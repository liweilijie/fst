// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/image',
    '@nuxtjs/i18n',
  ],
  
  css: [
    '~/assets/css/main.css'
  ],
  
  app: {
    head: {
      title: 'Brikly Construction - Building Your Dreams to Reality',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Professional construction services in Austin, Texas. Custom homes, commercial buildings, and renovations built to last.' },
        { name: 'theme-color', content: '#063231' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },
  
  image: {
    quality: 80,
    format: ['webp', 'avif', 'jpeg']
  },
  
  runtimeConfig: {
    public: {
      wordpressGraphqlEndpoint: 'http://theodore.test/graphql'
    }
  },
  
  i18n: {
    langDir: 'locales',
    locales: [
      {
        code: 'en',
        iso: 'en-US',
        name: 'English',
        file: 'en.json'
      },
      {
        code: 'zh',
        iso: 'zh-CN',
        name: '中文',
        file: 'zh.json'
      }
    ],
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
      alwaysRedirect: true,
      fallbackLocale: 'en'
    },
    vueI18n: './i18n.config.ts'
  }
})
