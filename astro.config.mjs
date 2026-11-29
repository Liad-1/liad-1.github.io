// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // GitHub Pages user site, served from the domain root: https://liad-1.github.io/
  // (If this ever moves to a project repo like github.com/Liad-1/<repo>,
  //  add `base: '/<repo>'` here. Links built with withBase() will follow.)
  site: 'https://liad-1.github.io',
  vite: {
    plugins: [
      {
        // Cross-origin isolation for the WebAssembly demos (pthreads need SharedArrayBuffer).
        // In production, public/demos/coi-serviceworker.js provides these instead.
        // Only /demos/ gets them, so cross-origin iframes elsewhere (the Desmos embeds) still load.
        name: 'demos-cross-origin-isolation',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            if (req.url?.startsWith('/demos/')) {
              res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
              res.setHeader('Cross-Origin-Embedder-Policy', 'require-corp');
            }
            next();
          });
        },
      },
    ],
  },
});
