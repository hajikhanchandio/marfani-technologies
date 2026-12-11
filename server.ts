import 'dotenv/config';
import express, {type Request, type Response} from 'express';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {processContactSubmission} from './server/contactHandler';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(__dirname, 'data');

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || 'unknown';
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({limit: '32kb'}));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ok: true});
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    try {
      const result = await processContactSubmission({
        rawBody: req.body,
        clientIp: getClientIp(req),
        allowLocalFallback: true,
        localDataDir: DATA_DIR,
      });
      res.status(result.status).json(result.body);
    } catch (error) {
      console.error('Failed to process contact submission:', error);
      res.status(500).json({
        ok: false,
        error: 'Unable to record your inquiry at the moment. Please try again shortly.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, {extensions: ['html']}));
    app.get('*', (req: Request, res: Response) => {
      const cleanPath = req.path.replace(/^\/+|\/+$/g, '');
      const candidate = cleanPath
        ? path.resolve(distDir, cleanPath, 'index.html')
        : path.resolve(distDir, 'index.html');
      if (candidate.startsWith(distDir + path.sep) && fs.existsSync(candidate)) {
        res.sendFile(candidate);
        return;
      }
      const notFoundHtml = path.resolve(distDir, '404.html');
      if (fs.existsSync(notFoundHtml)) {
        res.status(404).sendFile(notFoundHtml);
        return;
      }
      res.status(404).sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Marfani Technologies server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup failure:', err);
  process.exit(1);
});
