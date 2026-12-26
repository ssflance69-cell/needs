import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://needsteel.in',
  output: 'static',
  build: {
    format: 'directory'
  },
  trailingSlash: 'always',
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap({
      filter: (page) => !page.includes('/catalogue/'),
    }),
  ],
  vite: {
    preview: {
      allowedHosts: ['needsteel.in', 'www.needsteel.in', 'needs-2ri2.onrender.com', '.onrender.com', 'localhost'],
    },
    server: {
      allowedHosts: ['needsteel.in', 'www.needsteel.in', 'needs-2ri2.onrender.com', '.onrender.com', 'localhost'],
    },
  },
});
