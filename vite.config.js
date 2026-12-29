import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

import { cloudflare } from "@cloudflare/vite-plugin";

export default defineConfig({
  base: './',
  plugins: [react(), VitePWA({
    registerType: 'autoUpdate', strategies:'injectManifest', srcDir:'src', filename:'sw.js', injectManifest:{globPatterns:['**/*.{js,css,html}']},
    includeAssets: ['favicon.svg', 'apple-touch-icon.png', 'offline.html'],
    manifest: {
      id: '/',
      name: 'NAMMA KARNATAKA',
      short_name: 'Namma KTK',
      description: 'Public Services Platform for Karnataka',
      theme_color: '#062417',
      background_color: '#062417',
      display: 'standalone',
      orientation: 'portrait-primary',
      start_url: '/',
      scope: '/',
      lang: 'en-IN',
      dir: 'ltr',
      categories: ['government', 'utilities', 'news', 'education', 'health'],
      icons: [{ src: '/nk-icon.png', sizes: '512x512', type: 'image/png', purpose: 'any' }, { src: '/nk-icon.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }]
    },
    workbox: {
      maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
      globPatterns: ['**/*.{js,css,html}'],
      runtimeCaching: [
        { urlPattern: /open-meteo/, handler: 'NetworkFirst', options: { cacheName: 'weather', expiration: { maxAgeSeconds: 1800 } } },
        { urlPattern: /api\/rss/, handler: 'NetworkFirst', options: { cacheName: 'news', expiration: { maxAgeSeconds: 600 } } },
        { urlPattern: /overpass-api/, handler: 'NetworkFirst', options: { cacheName: 'osm', expiration: { maxAgeSeconds: 3600 } } },
        { urlPattern: /fonts\.googleapis/, handler: 'CacheFirst', options: { cacheName: 'fonts', expiration: { maxAgeSeconds: 2592000 } } },
        { urlPattern: /fonts\.gstatic/, handler: 'CacheFirst', options: { cacheName: 'fonts-static', expiration: { maxAgeSeconds: 2592000 } } }
      ]
    }
  }), cloudflare()]
});