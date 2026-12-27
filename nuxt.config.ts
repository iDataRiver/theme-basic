// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  srcDir: '.',
  compatibilityDate: '2025-09-01',
  devtools: { enabled: true },
  runtimeConfig: {
    idatariverMerchantSecret: '',
    public: {
      idatariver: 'https://www.idatariver.com',
      idatariverServer: 'https://open.idatariver.com',
      apiEncryptKey: 'Powered By iDataRiver.com',
    }
  },
  components: [
    {
      path: '~/components',
    },
  ],
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/i18n',
    '@nuxtjs/sitemap',
    '@nuxt/image',
  ],
  css: ['~/assets/css/main.css'],
  nitro: { // 性能优化
    compressPublicAssets: true,
    cloudflare: { nodeCompat: true, deployConfig: true },
  },
  i18n: {
    vueI18n: '../i18n.config.ts',
    locales: [
      { code: 'en', language: 'en' },
      { code: 'es', language: 'es' },  // 西班牙语
      { code: 'de', language: 'de' },  // 德语
      { code: 'fr', language: 'fr' },  // 法语
      { code: 'ja', language: 'ja' },  // 日语
      { code: 'zh-cn', language: 'zh-cn' },  // 简体中文
      { code: 'zh-hk', language: 'zh-hk' },  // 繁体中文
      { code: 'ko', language: 'ko' },  // 韩语
      { code: 'tr', language: 'tr' },  // 土耳其
      { code: 'ru', language: 'ru' },  // 俄语
      { code: 'uk', language: 'uk' },  // 乌克兰
      { code: 'uz', language: 'uz' },  // 乌兹别克语
      { code: 'kk', language: 'kk' },  // 哈萨克语
      { code: 'pl', language: 'pl' },  // 波兰语
      { code: 'ar', language: 'ar' },  // 阿拉伯语
      { code: 'pt', language: 'pt' },  // 葡萄牙语
      { code: 'fa', language: 'fa' },  // 波斯语
      { code: 'pa', language: 'pa' },  // 旁遮普语
    ],  // used in URL path prefix
    defaultLocale: 'en',    // default locale of your project for Nuxt pages and routings
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      //redirectOn: 'all',
      alwaysRedirect: true,
    }
  },
  sitemap: {
    autoLastmod: true,
    // Keep the existing /<locale>-sitemap.xml URLs.
    sitemapsPathPrefix: false,
    sitemaps: { sitemap: { includeAppSources: true } },
  },
})
