import {AlertCircle, CheckCircle2, Loader2, Send} from 'lucide-react';
import {useEffect, useState, type FormEvent} from 'react';
import {COMPANY_INFO, FOUNDER_INFO} from '../data/companyData';

interface ContactSectionProps {
  prefilledSubject?: string;
  isSubpage?: boolean;
}

interface FormValues {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  companyWebsite: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection({prefilledSubject, isSubpage = false}: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
    companyWebsite: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [lastSubmittedKey, setLastSubmittedKey] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{id: string; receivedAt: string} | null>(null);

  useEffect(() => {
    if (prefilledSubject) {
      setValues((prev) => ({...prev, subject: prefilledSubject}));
      setErrors((prev) => ({...prev, subject: undefined}));
      setConfirmation(null);
    }
  }, [prefilledSubject]);

  function validate(form: FormValues): FormErrors {
    const next: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 2) {
      next.subject = 'Please enter a subject for your inquiry.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);
    setConfirmation(null);

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (submitting) return;

    const fingerprint = `${values.email.trim().toLowerCase()}::${values.subject.trim()}::${values.message.trim()}`;
    if (lastSubmittedKey === fingerprint) {
      setServerError('This exact message was already submitted. Please edit your message before resending.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          companyWebsite: values.companyWebsite,
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        id?: string;
        receivedAt?: string;
        error?: string;
        fieldErrors?: FormErrors;
      } | null;

      if (!response.ok || !payload?.ok || !payload.id) {
        if (payload?.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setServerError(
          payload?.error || 'Unable to submit your message right now. Please try again shortly.',
        );
        return;
      }

      setConfirmation({
        id: payload.id,
        receivedAt: payload.receivedAt || new Date().toISOString(),
      });
      setLastSubmittedKey(fingerprint);
      setValues({fullName: '', email: '', subject: '', message: '', companyWebsite: ''});
      setErrors({});
    } catch {
      setServerError('Network error while contacting the server. Please check your connection.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className={`border-t border-[rgba(246,242,233,0.1)] theme-transition ${
        isSubpage ? 'py-14 sm:py-20' : 'py-24 sm:py-32'
      }`}
      style={{backgroundColor: 'var(--bg-surface)'}}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Studio Invitation */}
          <div className="lg:col-span-5 space-y-7">
            <div>
              <p className="font-mono text-xs tracking-[0.22em] text-[#B9A9FF] mb-3">
                07 <span className="mx-1.5 opacity-40">/</span> CONTACT
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#F6F2E9] text-balance">
                Start Something Bold.
              </h2>
            </div>

            <p className="text-base leading-relaxed text-[#B9A9FF]">
              Interested in collaborating on AI software, full-stack web engineering, or digital
              products? Reach out directly through the form below.
            </p>

            <div className="pt-6 border-t border-[rgba(246,242,233,0.1)] space-y-4">
              <div>
                <p className="text-xs font-medium text-[#A69FC4]">Company</p>
                <p className="text-sm font-semibold text-[#F6F2E9] mt-0.5">{COMPANY_INFO.name}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#A69FC4]">Founder &amp; CEO</p>
                <p className="text-sm font-semibold text-[#F6F2E9] mt-0.5">{FOUNDER_INFO.name}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#A69FC4]">Profiles</p>
                <div className="mt-1.5 flex flex-wrap gap-4 text-sm">
                  {FOUNDER_INFO.profiles.map((p) => (
                    <a
                      key={p.label}
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 transition-colors text-[var(--accent-secondary)] hover:text-[#F6F2E9]"
                    >
                      {p.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Preserving Backend /api/contact + CONTACT_WEBHOOK_URL */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 rounded-3xl border border-[rgba(246,242,233,0.12)] space-y-5"
              style={{backgroundColor: 'var(--bg-ink)'}}
            >
              {/* Invisible anti-spam honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-companyWebsite">Company Website</label>
                <input
                  id="contact-companyWebsite"
                  name="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.companyWebsite}
                  onChange={(e) => setValues((v) => ({...v, companyWebsite: e.target.value}))}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="block text-xs font-semibold text-[#F6F2E9] mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.fullName}
                    onChange={(e) => {
                      setValues((v) => ({...v, fullName: e.target.value}));
                      if (errors.fullName) setErrors((err) => ({...err, fullName: undefined}));
                    }}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`w-full px-4 py-3 rounded-xl bg-[#1E1B33]/80 border text-sm text-[#F6F2E9] placeholder:text-[#7E76A1] focus:outline-none focus:ring-2 focus:ring-[var(--accent-secondary)]/70 transition-colors ${
                      errors.fullName
                        ? 'border-rose-400'
                        : 'border-[rgba(246,242,233,0.14)] focus:border-[var(--accent-secondary)]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-rose-300" role="alert">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#F6F2E9] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={(e) => {
                      setValues((v) => ({...v, email: e.target.value}));
                      if (errors.email) setErrors((err) => ({...err, email: undefined}));
                    }}
                    placeholder="name@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full px-4 py-3 rounded-xl bg-[#1E1B33]/80 border text-sm text-[#F6F2E9] placeholder:text-[#7E76A1] focus:outline-none focus:ring-2 focus:ring-[var(--accent-secondary)]/70 transition-colors ${
                      errors.email
                        ? 'border-rose-400'
                        : 'border-[rgba(246,242,233,0.14)] focus:border-[var(--accent-secondary)]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-300" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-[#F6F2E9] mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => {
                    setValues((v) => ({...v, subject: e.target.value}));
                    if (errors.subject) setErrors((err) => ({...err, subject: undefined}));
                  }}
                  placeholder="Project collaboration, AI engineering, or software inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  className={`w-full px-4 py-3 rounded-xl bg-[#1E1B33]/80 border text-sm text-[#F6F2E9] placeholder:text-[#7E76A1] focus:outline-none focus:ring-2 focus:ring-[var(--accent-secondary)]/70 transition-colors ${
                    errors.subject
                      ? 'border-rose-400'
                      : 'border-[rgba(246,242,233,0.14)] focus:border-[var(--accent-secondary)]'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-300" role="alert">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#F6F2E9] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(e) => {
                    setValues((v) => ({...v, message: e.target.value}));
                    if (errors.message) setErrors((err) => ({...err, message: undefined}));
                  }}
                  placeholder="Share details about your idea, timeline, or goals."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full px-4 py-3 rounded-xl bg-[#1E1B33]/80 border text-sm text-[#F6F2E9] placeholder:text-[#7E76A1] focus:outline-none focus:ring-2 focus:ring-[var(--accent-secondary)]/70 transition-colors resize-y ${
                    errors.message
                      ? 'border-rose-400'
                      : 'border-[rgba(246,242,233,0.14)] focus:border-[var(--accent-secondary)]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-300" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              {serverError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-950/60 border border-rose-400/50 text-sm text-rose-100"
                >
                  <AlertCircle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{serverError}</span>
                </div>
              )}

              {confirmation && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 p-4 rounded-xl bg-[#1E1B33] border border-[var(--accent-secondary)] text-sm text-[#F6F2E9]"
                >
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 mt-0.5"
                    style={{color: 'var(--accent-secondary)'}}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold">Inquiry received and forwarded.</p>
                    <p className="text-xs text-[#B9A9FF] mt-0.5 font-mono">
                      Reference: {confirmation.id.slice(0, 8)}
                    </p>
                  </div>
                </div>
              )}

              <div className="pt-2 flex items-center justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-secondary)]"
                  style={{
                    backgroundColor: 'var(--accent-secondary)',
                    color: 'var(--accent-secondary-text, #171526)',
                  }}
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
