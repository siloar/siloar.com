import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const siteUrl = process.env.SITE_URL || process.env.CF_PAGES_URL;

export default defineConfig({
  ...(siteUrl ? { site: siteUrl } : {}),
  integrations: [mdx(), ...(siteUrl ? [sitemap()] : [])],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark-default',
      wrap: true,
    },
  },
});
