import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig(({ mode }) => {
  const isProd = mode === 'production'

  return {
    plugins: [
      react(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['favicon.svg', 'offline.html'],
        manifest: {
          name: 'ShopSwift',
          short_name: 'ShopSwift',
          description: 'Modern PWA shop',
          theme_color: '#111827',
          background_color: '#ffffff',
          display: 'standalone',
          start_url: '/',
          icons: [
            { src: '/pwa-192.png', sizes: '192x192', type: 'image/png' },
            { src: '/pwa-512.png', sizes: '512x512', type: 'image/png' }
          ]
        },
        // Use offline fallback ONLY in production
        ...(isProd
          ? {
              workbox: {
                navigateFallback: '/offline.html',
                runtimeCaching: [
                  {
                    urlPattern: ({ url }) =>
                      url.origin === self.location.origin && url.pathname.startsWith('/assets'),
                    handler: 'CacheFirst',
                    options: {
                      cacheName: 'assets-cache',
                      expiration: { maxEntries: 100, maxAgeSeconds: 60 * 60 * 24 * 30 }
                    }
                  },
                  {
                    urlPattern: ({ url }) =>
                      url.origin === self.location.origin && url.pathname.startsWith('/'),
                    handler: 'NetworkFirst',
                    options: { cacheName: 'pages-cache', networkTimeoutSeconds: 3 }
                  },
                  {
                    // API (dev/prod localhost backend)
                    urlPattern: ({ url }) =>
                      (url.hostname === 'localhost' || url.hostname === '127.0.0.1') && url.port === '5051',
                    handler: 'NetworkFirst',
                    options: { cacheName: 'api-cache', networkTimeoutSeconds: 3 }
                  },
                  {
                    urlPattern: ({ request }) => request.destination === 'image',
                    handler: 'StaleWhileRevalidate',
                    options: { cacheName: 'img-cache' }
                  }
                ]
              }
            }
          : {}),
        // Always enable SW in dev so beforeinstallprompt can fire
        devOptions: {
          enabled: true,
          navigateFallback: 'index.html'
        }
      })
    ],
    server: { port: 5174, open: true }
  }
})
