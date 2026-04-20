import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import UnoCSS from 'unocss/vite'
import Icons from 'unplugin-icons/vite'
import { FileSystemIconLoader } from 'unplugin-icons/loaders'

export default defineConfig({
  base: '/bigview/',
  plugins: [
    vue(),
    UnoCSS(),
    Icons({
      compiler: 'vue3',
      customCollections: {
        home: FileSystemIconLoader('src/assets/svg/home', (svg) =>
          svg.replace(/^<svg /, '<svg fill="currentColor" '),
        ),
      },
    }),
  ],
  resolve: {
    alias: [{ find: '@', replacement: '/src' }],
  },
  css: {
    preprocessorOptions: {
      less: {
        modifyVars: {
          hack: `true; @import (reference) "${resolve('src/assets/style/index.less')}";`,
        },
        javascriptEnabled: true,
      },
    },
  },
  server: {
    port: 3500,
    https: {
      cert: 'C:/Users/14831/cert.crt',
      key: 'C:/Users/14831/cert.key'
    },
    proxy: {
      '/auth': {
        target: 'https://minepilot.cn:30110/',
        changeOrigin: true,
      },
      '/kkjy': {
        target: 'http://125.34.88.37:10050',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/kkjy/, ''),
      },
      '/live': {
        target: 'ws://10.5.1.200:32205/',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/live/, ''),
      },
      '/v1.0': {
        target: 'http://10.200.206.92:10017/',
        changeOrigin: true,
      },
      '/v1': {
        target: 'http://10.200.206.92:10017/',
        changeOrigin: true,
      },
      '/customapi': {
        target: 'http://10.200.206.111:31080/',
        changeOrigin: true,
      },
      '/xixuanapi': {
        target: 'http://10.10.13.111/',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/xixuanapi/, ''),
      },
      '/api/asr/ws': {
        target: 'wss://125.34.88.63:10007',
        changeOrigin: true,
        ws: true,
        secure: false, // Allow self-signed certificates
        rewrite: (path) => path.replace(/^\/api\/asr\/ws/, ''),
      },
      // Dify 聊天服务代理
      '/dify-api': {
        target: 'http://125.34.90.125:19880',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/dify-api/, ''),
      },
    },
  },
})
