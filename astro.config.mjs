import { defineConfig } from 'astro/config';

// غيّر site إلى نطاق المجلة قبل النشر
export default defineConfig({
  site: 'https://mastoor.example',
  trailingSlash: 'always',
});
