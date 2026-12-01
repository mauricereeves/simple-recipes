// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import netlify from '@astrojs/netlify';

// https://astro.build/config
// All site pages are still prerendered to static HTML. The Netlify adapter is
// only needed so the Keystatic editor (/keystatic) and its API can run on demand.
export default defineConfig({
  integrations: [react(), keystatic()],
  adapter: netlify(),
  vite: {
    plugins: [tailwindcss()]
  }
});
