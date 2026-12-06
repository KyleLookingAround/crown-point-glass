// Crown Point Glass — Astro configuration.
//
// Pages build to directory-style URLs (/glazing/, /repairs/ …) to match the
// addresses of the old WordPress site exactly, so existing Google rankings
// and links keep working when the domain is switched over.
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://crownpointglass.co.uk',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
});
