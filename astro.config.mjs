// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// User site on GitHub Pages: served at the domain root, so `site` only, no `base` (study B T-19).
export default defineConfig({
  site: 'https://alexandresgorlon-sketch.github.io',
  trailingSlash: 'always',
  i18n: {
    locales: ['en', 'it', 'pt', 'es'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', it: 'it', pt: 'pt-BR', es: 'es' } },
    }),
  ],
  // CSP as a <meta> tag with script/style hashes: GitHub Pages cannot send headers (study A R-22, study B T-25b).
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'none'",
      ],
    },
  },
});
