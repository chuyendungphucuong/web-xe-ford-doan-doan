import sitemap from "@astrojs/sitemap";
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://doanfordlongan.vn',
  output: 'static',
  integrations: [react(), sitemap()],
  vite: { plugins: [tailwindcss()] }
});
