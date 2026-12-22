import { defineConfig } from 'astro/config';

// Configurado para el repositorio raíz de organización: UCSE-Programacion-2.github.io
export default defineConfig({
  site: 'https://ucse-programacion-2.github.io',
  base: '/',
  output: 'static',
  compressHTML: true,
  markdown: {
    shikiConfig: {
      theme: 'github-dark-dimmed',
      wrap: false,
    },
  },
});
