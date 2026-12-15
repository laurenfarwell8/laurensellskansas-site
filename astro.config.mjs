import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { writeFile } from 'node:fs/promises';

// Everything is staging (noindex) unless SITE_ENV=production is set on purpose.
const live = process.env.SITE_ENV === 'production';
const site = live ? 'https://www.laurensellskansas.com' : process.env.DEPLOY_PRIME_URL || process.env.URL || 'http://localhost:4321';

const headers = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: camera=(), microphone=(), geolocation=()
${live ? '' : '  X-Robots-Tag: noindex, nofollow, noarchive\n'}
/_astro/*
  Cache-Control: public, max-age=31536000, immutable

/fonts/*
  Cache-Control: public, max-age=31536000, immutable
`;

const robots = live ? `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap-index.xml\n` : 'User-agent: *\nDisallow: /\n';

const indexing = {
  name: 'indexing-rules',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      await writeFile(new URL('_headers', dir), headers);
      await writeFile(new URL('robots.txt', dir), robots);
      logger.info(live ? 'PRODUCTION build: search engines allowed' : 'STAGING build: noindex');
    },
  },
};

export default defineConfig({
  site,
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },
  integrations: [...(live ? [sitemap({ filter: (page) => !page.includes('/thanks/') })] : []), indexing],
});
