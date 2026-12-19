import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://nanreseitrust.org',
  integrations: [
    tailwind(),
  ],
  output: 'static',
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
  vite: {
    server: {
      allowedHosts: true,
      hmr: false,
      watch: {
        ignored: ['**/dist/**', '**/.astro/**'],
      },
    },
    preview: {
      allowedHosts: true,
    },
  },
});
