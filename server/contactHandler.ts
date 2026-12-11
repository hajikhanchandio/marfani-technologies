import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

export interface ContactSubmissionResult {
  status: number;
  body: {
    ok: boolean;
    id?: string;
    receivedAt?: string;
    error?: string;
    fieldErrors?: Record<string, string>;
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_LIMIT_MAX = 8;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const DUPLICATE_WINDOW_MS = 60 * 1000;

const rateBuckets = new Map<string, {count: number; resetAt: number}>();
const recentFingerprints = new Map<string, number>();

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const bucket = rateBuckets.get(ip);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(ip, {count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS});
    return true;
  }
  if (bucket.count >= RATE_LIMIT_MAX) {
    return false;
  }
  bucket.count += 1;
  return true;
}

function isDuplicateSubmission(email: string, subject: string, message: string): boolean {
  const now = Date.now();
  for (const [key, expiresAt] of recentFingerprints.entries()) {
    if (now > expiresAt) {
      recentFingerprints.delete(key);
    }
  }
  const hash = crypto
    .createHash('sha256')
    .update(`${email}::${subject}::${message}`)
    .digest('hex');
  const existing = recentFingerprints.get(hash);
  if (existing && now < existing) {
    return true;
  }
  recentFingerprints.set(hash, now + DUPLICATE_WINDOW_MS);
  return false;
}

export function isAllowedWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '0.0.0.0' ||
      host === '169.254.169.254' ||
      host.endsWith('.local') ||
      host.endsWith('.internal') ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

async function persistLocalInquiry(
  dataDir: string,
  record: {
    id: string;
    fullName: string;
    email: string;
    subject: string;
    message: string;
    receivedAt: string;
  },
): Promise<void> {
  const resolvedDir = path.resolve(dataDir);
  const resolvedTarget = path.resolve(resolvedDir, 'inquiries.jsonl');
  if (!resolvedTarget.startsWith(resolvedDir + path.sep)) {
    throw new Error('Invalid storage path');
  }
  await fs.mkdir(resolvedDir, {recursive: true});
  await fs.appendFile(resolvedTarget, JSON.stringify(record) + '\n', {
    encoding: 'utf8',
    mode: 0o600,
  });
}

export async function processContactSubmission({
  rawBody,
  clientIp,
  allowLocalFallback,
  localDataDir,
}: {
  rawBody: unknown;
  clientIp: string;
  allowLocalFallback: boolean;
  localDataDir?: string;
}): Promise<ContactSubmissionResult> {
  if (!checkRateLimit(clientIp)) {
    return {
      status: 429,
      body: {
        ok: false,
        error: 'Too many submissions received. Please wait a few minutes before trying again.',
      },
    };
  }

  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return {status: 400, body: {ok: false, error: 'Invalid request payload.'}};
  }

  const body = rawBody as Record<string, unknown>;

  // Reject automated submissions triggering the hidden honeypot
  const honeypot = sanitizeText(body.companyWebsite, 200);
  if (honeypot.length > 0) {
    return {status: 400, body: {ok: false, error: 'Unable to process submission.'}};
  }

  const fullName = sanitizeText(body.fullName, 120);
  const email = sanitizeText(body.email, 160).toLowerCase();
  const subject = sanitizeText(body.subject, 160);
  const message = sanitizeText(body.message, 4000);

  const fieldErrors: Record<string, string> = {};
  if (fullName.length < 2) {
    fieldErrors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  if (!EMAIL_PATTERN.test(email)) {
    fieldErrors.email = 'Please enter a valid email address.';
  }
  if (subject.length < 2) {
    fieldErrors.subject = 'Please provide a brief subject for your inquiry.';
  }
  if (message.length < 10) {
    fieldErrors.message = 'Please enter a message of at least 10 characters.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: 400,
      body: {
        ok: false,
        error: 'Please review the highlighted fields.',
        fieldErrors,
      },
    };
  }

  if (isDuplicateSubmission(email, subject, message)) {
    return {
      status: 409,
      body: {
        ok: false,
        error: 'Duplicate submission detected. Please wait a minute before sending again.',
      },
    };
  }

  const record = {
    id: crypto.randomUUID(),
    fullName,
    email,
    subject,
    message,
    receivedAt: new Date().toISOString(),
  };

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

  if (webhookUrl) {
    if (!isAllowedWebhookUrl(webhookUrl)) {
      console.error('CONTACT_WEBHOOK_URL rejected by HTTPS/SSRF policy.');
      return {
        status: 500,
        body: {
          ok: false,
          error: 'Contact forwarding configuration is invalid. Please contact the site administrator.',
        },
      };
    }

    try {
      const upstream = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          source: 'Marfani Technologies Website',
          id: record.id,
          name: record.fullName,
          fullName: record.fullName,
          email: record.email,
          _replyto: record.email,
          subject: record.subject,
          _subject: `[Marfani Technologies] ${record.subject}`,
          message: record.message,
          receivedAt: record.receivedAt,
        }),
      });

      if (!upstream.ok) {
        console.error(`Contact webhook returned status ${upstream.status}`);
        return {
          status: 502,
          body: {
            ok: false,
            error: 'Unable to deliver your inquiry right now. Please try again shortly.',
          },
        };
      }
    } catch (err) {
      console.error('Contact webhook forwarding failed:', err);
      return {
        status: 502,
        body: {
          ok: false,
          error: 'Unable to reach the inquiry delivery service. Please try again shortly.',
        },
      };
    }
  } else if (!allowLocalFallback) {
    return {
      status: 503,
      body: {
        ok: false,
        error:
          'Contact forwarding is not configured on the server. Please set CONTACT_WEBHOOK_URL.',
      },
    };
  }

  if (allowLocalFallback && localDataDir) {
    await persistLocalInquiry(localDataDir, record);
  }

  return {
    status: 201,
    body: {
      ok: true,
      id: record.id,
      receivedAt: record.receivedAt,
    },
  };
}
