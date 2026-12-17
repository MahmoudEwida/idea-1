import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, 'dist');
const PUBLIC_DIR = path.resolve(__dirname, 'public');
const PORT = 3000;

async function startServer() {
  const app = express();
  app.disable('x-powered-by');

  const distIndex = path.join(DIST_DIR, 'index.html');

  if (fs.existsSync(distIndex)) {
    // Serve Vite content-hashed JS/CSS bundles with immutable caching
    app.use(
      '/assets',
      express.static(path.join(DIST_DIR, 'assets'), {
        maxAge: '1y',
        immutable: true,
        etag: true,
        fallthrough: true,
      })
    );

    // Fallback to /public/assets in case any uploaded media was added after build
    app.use(
      '/assets',
      express.static(path.join(PUBLIC_DIR, 'assets'), {
        maxAge: '1y',
        immutable: true,
        etag: true,
      })
    );

    // Serve remaining dist files (e.g. src/assets if present)
    app.use(
      express.static(DIST_DIR, {
        index: false,
        etag: true,
      })
    );

    // SPA HTML entry point — never cached so fresh builds apply immediately
    app.get(/.*/, (_req, res) => {
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.sendFile(distIndex);
    });
  } else {
    // Fallback to Vite dev middleware only if dist/ has not been built yet
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const httpServer = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Athbah server listening on http://0.0.0.0:${PORT}`);
  });

  // Match Cloud Run / nginx keep-alive windows so pooled sockets never close mid-request
  httpServer.keepAliveTimeout = 65_000;
  httpServer.headersTimeout = 66_000;
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
