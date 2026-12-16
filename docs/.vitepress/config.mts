import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'

const siteUrl = 'https://dorydb.dev'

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
    // Link previews in messengers and social media. Crawlers need absolute URLs.
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'DoryDB' }],
    ['meta', { property: 'og:image', content: `${siteUrl}/og-image.png` }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { property: 'og:image:alt', content: 'DoryDB logo, a forgetful fish whose body is a database cylinder' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ],
  // Gives every page a preview with its own title, description, and URL.
  transformHead({ pageData, title, description }) {
    const path = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    return [
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: `${siteUrl}/${path}` }],
    ]
  },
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
