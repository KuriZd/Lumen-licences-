// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // TODO: reemplazar por el dominio final (ver TODO.md)
  site: process.env.PAGES_SITE_URL || 'https://lumenlicencias.mx',
  base: process.env.PAGES_BASE_PATH || '/',
  vite: {
    plugins: [tailwindcss()],
  },
});
