import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://nlarrea.dev',
  trailingSlash: 'ignore',
  i18n: {
    locales: ['en', 'es'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
  // The font files live in this repository, so visitors never call Google.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Dela Gothic One',
      cssVariable: '--font-title',
      fallbacks: ['Impact', 'sans-serif'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/dela-gothic-one-latin-400-normal.woff2'], weight: 400, style: 'normal' },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'M PLUS 1',
      cssVariable: '--font-text',
      fallbacks: ['Hiragino Sans', 'sans-serif'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/m-plus-1-latin-wght-normal.woff2'], weight: '100 900', style: 'normal' },
        ],
      },
    },
  ],
  integrations: [sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es' } } })],
});
