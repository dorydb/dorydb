import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'DoryDB',
  description: 'An event store for the browser, built on IndexedDB.',
  lang: 'en-US',
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', href: '/logo/favicon.svg', type: 'image/svg+xml' }],
    ['link', { rel: 'icon', href: '/logo/favicon.ico', sizes: '48x48' }],
    ['link', { rel: 'apple-touch-icon', href: '/logo/apple-touch-icon.png' }],
  ],
  vite: {
    // Serve the repository's public/ folder, which the README also uses for the logo.
    publicDir: fileURLToPath(new URL('../../public', import.meta.url)),
  },
  themeConfig: {
    logo: { src: '/logo/dorydb-transparent.svg', alt: '' },
    nav: [{ text: 'Guide', link: '/guide/why-dorydb' }],
    sidebar: [
      {
        text: 'Introduction',
        items: [{ text: 'Why DoryDB?', link: '/guide/why-dorydb' }],
      },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/dorydb/dorydb' },
      { icon: 'npm', link: 'https://www.npmjs.com/package/dorydb' },
    ],
    editLink: {
      pattern: 'https://github.com/dorydb/dorydb/edit/main/docs/:path',
    },
    search: { provider: 'local' },
    footer: {
      message: 'Released under the Apache License 2.0.',
    },
  },
})
