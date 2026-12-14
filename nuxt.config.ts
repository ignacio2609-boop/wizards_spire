// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite';
import { DICE_BOX_ASSET_PATH } from './shared/dice-box';

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxt/eslint',
    '@pinia/nuxt',
    '@vueuse/nuxt',
    '@nuxtjs/i18n',
    'pinia-plugin-persistedstate/nuxt',
  ],
  i18n: {
    defaultLocale: 'en',
    locales: [
      { code: 'en', file: 'en.json', name: 'English' },
      { code: 'es', file: 'es.json', name: 'Español' },
    ],
    strategy: 'no_prefix',
  },
  // Every store is persisted unless it declares persist: false
  piniaPluginPersistedstate: { auto: true },
  css: [
    '~/assets/css/global.css',
    '~/assets/css/creation.css',
    '~/assets/css/grimoire.css',
    '~/assets/css/tower.css',
  ],
  typescript: {
    // Unit tests import app code through Nuxt aliases (test/nuxt is already included by Nuxt)
    tsConfig: { include: ['../test/unit/**/*'] },
    // Node-side scripts (SRD import) aren't covered by any of Nuxt's generated tsconfigs
    nodeTsConfig: {
      include: ['../scripts/**/*', '../vitest.config.ts'],
      compilerOptions: { types: ['node'] },
    },
  },
  nitro: {
    publicAssets: [
      {
        baseURL: DICE_BOX_ASSET_PATH,
        // Nitro resolves this relative to the server/ directory
        dir: '../node_modules/@3d-dice/dice-box/dist/assets',
      },
    ],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
