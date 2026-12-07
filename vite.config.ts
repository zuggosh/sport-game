import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  // Относительные пути: сайт работает и в корне домена, и в подпапке GitHub Pages.
  base: './',
  plugins: [
    react(),
    VitePWA({
      // Новая версия скачивается в фоне и открывается при следующем запуске.
      // Страница сама не перезагружается, чтобы не мешать идущей игре.
      registerType: 'autoUpdate',
      injectRegister: 'script-defer',
      manifest: {
        name: 'В клетку',
        short_name: 'В клетку',
        description: 'Тренировка-игра: 30 минут, чтобы закрасить всё поле',
        lang: 'ru',
        start_url: './',
        scope: './',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#0B0820',
        theme_color: '#0B0820',
        categories: ['fitness', 'games'],
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Без этого новая версия ждёт, пока закроют все окна игры.
        skipWaiting: true,
        clientsClaim: true,
        // Всё, что нужно для игры без интернета. Греческий и другие лишние алфавиты не скачиваем.
        globPatterns: ['**/*.{html,js,css,svg,png,woff2}'],
        globIgnores: ['**/*-ext-*', '**/*-greek-*', '**/*-vietnamese-*'],
      },
    }),
  ],
})
