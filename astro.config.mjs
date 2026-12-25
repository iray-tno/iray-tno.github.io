// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { hozo } from '@hozo/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://iray-tno.github.io',
  integrations: [react(), sitemap()],
  vite: {
    // Hozo must run before other JSX/CSS transforms so it sees the raw source.
    plugins: [hozo({ css: 'src/styles/global.css' }), tailwindcss()],
  },
});
