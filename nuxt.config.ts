import tailwindcss from '@tailwindcss/vite';
import { DEFAULT_LOCALE, LOCALE_DEFINITIONS } from './app/config/locales';
import { PROTECTED_DOCUMENT_ROUTE_PATHS } from './app/config/protected-documents';
import { APP_ROUTE_PATHS } from './app/config/routes';

const baseURL = process.env.NUXT_APP_BASE_URL || '/';
const prerenderRoutes = LOCALE_DEFINITIONS.flatMap(({ code }) =>
  Object.values(APP_ROUTE_PATHS).map((path) =>
    code === DEFAULT_LOCALE ? path : `/${code}${path === '/' ? '' : path}`,
  ),
).concat(PROTECTED_DOCUMENT_ROUTE_PATHS);
export default defineNuxtConfig({
  ssr: true,

  devtools: {
    enabled: false,
  },

  app: {
    baseURL,
    pageTransition: {
      name: 'page',
      mode: 'out-in',
    },
    head: {
      meta: [
        { name: 'color-scheme', content: 'dark light' },
        { name: 'theme-color', content: '#030509', media: '(prefers-color-scheme: dark)' },
        { name: 'theme-color', content: '#f3f7fc', media: '(prefers-color-scheme: light)' },
        { property: 'og:site_name', content: 'Matthias Löhden | Senior Software Engineer' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'Matthias Löhden | Senior Software Engineer' },
        {
          property: 'og:description',
          content:
            'Senior Software Engineer with experience in enterprise applications, software architecture, system integration, DevOps and production operations.',
        },
        { property: 'og:image', content: 'https://matthiasloehden.github.io/portfolio/social-preview.png' },
        { property: 'og:image:width', content: '1734' },
        { property: 'og:image:height', content: '907' },
        { property: 'og:image:alt', content: 'Matthias Löhden, Senior Software Engineer' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Matthias Löhden | Senior Software Engineer' },
        {
          name: 'twitter:description',
          content:
            'Senior Software Engineer with experience in enterprise applications, software architecture, system integration, DevOps and production operations.',
        },
        { name: 'twitter:image', content: 'https://matthiasloehden.github.io/portfolio/social-preview.png' },
        { name: 'twitter:image:alt', content: 'Matthias Löhden, Senior Software Engineer' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: `${baseURL}favicon.svg` }],
    },
  },

  modules: ['@nuxtjs/i18n'],

  i18n: {
    baseUrl: process.env.NUXT_PUBLIC_I18N_BASE_URL || 'https://matthiasloehden.github.io/portfolio/',
    defaultLocale: DEFAULT_LOCALE,
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
    langDir: 'locales',
    locales: LOCALE_DEFINITIONS.map(({ code, name, language, file }) => ({ code, name, language, file })),
    experimental: {
      prerenderMessages: true,
    },
  },

  css: ['@/assets/style/main.css'],

  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      // Pre-bundling GPU dependencies prevents cold-load module invalidation during hydration.
      include: ['three', 'three/addons/misc/GPUComputationRenderer.js'],
    },
    server: {
      watch: {
        usePolling: true,
        interval: 1000,
      },
    },
  },

  nitro: {
    preset: 'static',
    prerender: {
      routes: prerenderRoutes,
    },
  },

  compatibilityDate: '2024-12-05',
});
