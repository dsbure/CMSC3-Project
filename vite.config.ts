import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';
import legacy from '@vitejs/plugin-legacy';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

// lovingly written by google gemini cause vercel dev will break everything
// and will not say sorry
// </3
function localBlobUploadPlugin(): Plugin {
  return {
    name: 'local-blob-upload',
    configureServer(server) {
      const env = loadEnv('development', process.cwd(), '');
      if (env.BLOB_READ_WRITE_TOKEN) {
        process.env.BLOB_READ_WRITE_TOKEN = env.BLOB_READ_WRITE_TOKEN;
      }

      server.middlewares.use('/api/upload', async (req, res, next) => {
        if (req.method !== 'POST') return next();

        let raw = '';
        req.on('data', (chunk) => {
          raw += chunk;
        });
        req.on('end', async () => {
          try {
            const body = JSON.parse(raw) as HandleUploadBody;
            const webRequest = new Request('http://localhost/api/blob-upload', {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: raw,
            });

            const jsonResponse = await handleUpload({
              body,
              request: webRequest,
              onBeforeGenerateToken: async () => ({
                allowedContentTypes: ['application/json', 'image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/avif'],
                allowOverwrite: true,
              }),
            });

            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(jsonResponse));
          } catch (err) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: (err as Error).message }));
          }
        });
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), localBlobUploadPlugin(), legacy(), VitePWA({ registerType: 'autoUpdate', workbox: { maximumFileSizeToCacheInBytes: 6 * 1024 * 1024 } })],
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
    // Playwright e2e specs live in e2e/.
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
