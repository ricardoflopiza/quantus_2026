// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// El sitio se publica desde `docs/` en GitHub Pages (rama main).
// `npm run build` regenera esa carpeta completa: no editar docs/ a mano.
export default defineConfig({
  site: 'https://www.quantus.cl',
  outDir: './docs',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap()],
  markdown: {
    shikiConfig: { theme: 'github-light' },
  },
});
