// Güvenlik politikası bilinçli olarak dar tutuldu: üçüncü taraf betik, font,
// analiz aracı veya çerez yok. Dış kaynak gerekirse önce buraya eklenmeli.
export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  devtools: { enabled: false },
  modules: ['@nuxtjs/i18n', 'nuxt-security'],
  css: ['~/assets/css/main.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: '#06303f' },
        // Resmî siteyle karışmaması için arama motorlarına kapalı.
        { name: 'robots', content: 'noindex, nofollow' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },

  i18n: {
    strategy: 'prefix',
    defaultLocale: 'tr',
    baseUrl: process.env.NUXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
    langDir: 'locales',
    locales: [
      { code: 'tr', language: 'tr-TR', name: 'Türkçe', file: 'tr.json' },
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
      { code: 'ar', language: 'ar', name: 'العربية', file: 'ar.json', dir: 'rtl' },
      { code: 'zh', language: 'zh-CN', name: '中文', file: 'zh.json' },
      { code: 'fr', language: 'fr-FR', name: 'Français', file: 'fr.json' },
      { code: 'es', language: 'es-ES', name: 'Español', file: 'es.json' },
      { code: 'ru', language: 'ru-RU', name: 'Русский', file: 'ru.json' },
    ],
    // Dil tercihi çerezi tutulmaz; dil yalnızca adresten okunur.
    detectBrowserLanguage: false,
  },

  routeRules: {
    '/': { redirect: '/tr' },
    '/api/**': { security: { rateLimiter: { tokensPerInterval: 300, interval: 60000 } } },
    '/_nuxt/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    '/**': { headers: { 'x-robots-tag': 'noindex, nofollow' } },
  },

  security: {
    nonce: true,
    ssg: { meta: false, hashScripts: false, hashStyles: false },
    sri: true,
    removeLoggers: true,
    hidePoweredBy: true,
    headers: {
      contentSecurityPolicy: {
        'default-src': ["'none'"],
        'base-uri': ["'none'"],
        'object-src': ["'none'"],
        'frame-ancestors': ["'none'"],
        'form-action': ["'self'"],
        'script-src': ["'self'", "'strict-dynamic'", "'nonce-{{nonce}}'"],
        'script-src-attr': ["'none'"],
        'style-src': ["'self'", "'nonce-{{nonce}}'"],
        'img-src': ["'self'", 'data:'],
        'font-src': ["'self'"],
        'connect-src': ["'self'"],
        'manifest-src': ["'self'"],
        'upgrade-insecure-requests': true,
      },
      strictTransportSecurity: { maxAge: 63072000, includeSubdomains: true, preload: true },
      referrerPolicy: 'strict-origin-when-cross-origin',
      xFrameOptions: 'DENY',
      xContentTypeOptions: 'nosniff',
      crossOriginOpenerPolicy: 'same-origin',
      crossOriginResourcePolicy: 'same-origin',
      crossOriginEmbedderPolicy: 'require-corp',
      originAgentCluster: '?1',
      permissionsPolicy: {
        camera: [],
        microphone: [],
        geolocation: [],
        payment: [],
        usb: [],
        'display-capture': [],
        fullscreen: [],
      },
      // Tarayıcılarda kaldırılmış XSS filtresi kapalı tutulur (CSP asıl korumadır).
      xXSSProtection: '0',
    },
    // Konferans ağında çok kişi aynı IP'yi paylaşır; sayfa ve dosya sınırı CDN/WAF'a bırakılır.
    rateLimiter: false,
    requestSizeLimiter: { maxRequestSizeInBytes: 16000, maxUploadFileRequestInBytes: 16000 },
    corsHandler: false,
  },

  // Fontlar data: URI olarak gömülmez; CSP'deki font-src 'self' korunur.
  vite: { build: { assetsInlineLimit: 0 } },

  typescript: { strict: true },
})
