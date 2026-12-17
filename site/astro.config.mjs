// @ts-check
import { defineConfig } from 'astro/config';

// Sajten publiceras på GitHub Pages under /orebro-demos.
export default defineConfig({
  site: 'https://jacof3412443.github.io',
  base: '/orebro-demos',
  trailingSlash: 'ignore',
  build: {
    inlineStylesheets: 'auto'
  }
});
