import { defineConfig, envField } from 'astro/config';
import react from '@astrojs/react';
import vercel from '@astrojs/vercel';
import keystatic from '@keystatic/astro';

// Static pages everywhere; the Keystatic editor routes (prerender = false) are the only on-demand routes,
// so the writing and research collections can be edited in the browser on a Vercel deployment.
export default defineConfig({
  site: 'https://hr1juldey.vercel.app',
  output: 'static',
  adapter: vercel(),
  build: { assets: '_assets' },
  integrations: [react(), keystatic()],
  vite: {
    // The Keystatic API route imports astro:env/server; esbuild's dependency scanner cannot see Astro's virtual
    // modules, so the package is left to Vite's normal pipeline where the env plugin resolves it.
    optimizeDeps: { exclude: ['@keystatic/astro'] },
  },
  // The three secrets Keystatic reads in production (GitHub storage); all optional so local builds run without them.
  env: {
    schema: {
      KEYSTATIC_GITHUB_CLIENT_ID: envField.string({ context: 'server', access: 'secret', optional: true }),
      KEYSTATIC_GITHUB_CLIENT_SECRET: envField.string({ context: 'server', access: 'secret', optional: true }),
      KEYSTATIC_SECRET: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
});
