import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://www.sunmay266.com',
  trailingSlash: 'never',
  build: {
    format: 'directory',
  },
  redirects: {
    '/en': '/international-patients',
  },
});
