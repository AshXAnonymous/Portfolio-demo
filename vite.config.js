import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = process.env.SITE_URL || (productionHost && `https://${productionHost}`)

const socialMetadata = {
  name: 'form-frame-social-metadata',
  apply: 'build',
  transformIndexHtml(html) {
    if (!siteUrl) return html

    const canonical = new URL('/', siteUrl).href
    const image = new URL('/images/social-cover.jpg', canonical).href

    return {
      html: html.replace('content="/images/social-cover.jpg"', `content="${image}"`),
      tags: [
        { tag: 'link', attrs: { rel: 'canonical', href: canonical }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:url', content: canonical }, injectTo: 'head' },
      ],
    }
  },
}

export default defineConfig({
  plugins: [react(), tailwindcss(), socialMetadata],
  css: {
    // Tailwind runs through its Vite plugin. Keep the PostCSS config local.
    postcss: { plugins: [] },
  },
})
