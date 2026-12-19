// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxt/a11y',
    '@nuxt/content',
    '@nuxt/hints',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/test-utils/module'
  ],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  ui: {
    // Unity reserves dark backgrounds for individual content sections.
    colorMode: false,
    eslint: {
      rules: {
        'no-unknown-classes': 'error',
        'no-conflicting-classes': 'error',
        'no-palette-colors': 'error'
      }
    }
  },

  runtimeConfig: {
    apiBaseUrl: '',
    asuDplBaseUrl: '',
    public: {
      eassoLoginUrl: '',
      adminHomeUrl: '',
      adminViewUrl: '',
      // Set NUXT_PUBLIC_SITE_URL at build time for prerendered social images.
      siteUrl: ''
    }
  },

  routeRules: {
    '/': { prerender: true }
  },

  devServer: {
    port: 8080
  },

  compatibilityDate: '2026-06-30',

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  }
})
