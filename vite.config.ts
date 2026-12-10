/// <reference types="vitest" />
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { seoHead } from './src/seo';

/** Writes the title, meta, Open Graph and JSON-LD tags from src/data/profile.ts into index.html. */
function seo(): Plugin {
  return {
    name: 'portfolio-seo',
    transformIndexHtml: (html) => html.replace('<!--seo-head-->', seoHead()),
  };
}

export default defineConfig({
  plugins: [react(), seo()],
  css: {
    modules: {
      localsConvention: 'camelCaseOnly',
    },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
});
