import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Injects URL-dependent SEO tags (canonical, og:url, og:image).
 * Set VITE_SITE_URL=https://yourdomain.com in .env.local or your host's env settings
 * so social previews get absolute URLs.
 */
function seoTags(siteUrl: string): Plugin {
  const base = siteUrl.replace(/\/$/, '')
  return {
    name: 'seo-tags',
    transformIndexHtml() {
      const image = `${base}/og-image.png`
      const tags = [
        { tag: 'meta', attrs: { property: 'og:image', content: image } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: image } },
      ]
      if (base) {
        tags.push(
          { tag: 'link', attrs: { rel: 'canonical', href: `${base}/` } } as never,
          { tag: 'meta', attrs: { property: 'og:url', content: `${base}/` } },
        )
      }
      return tags.map((t) => ({ ...t, injectTo: 'head' as const }))
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return {
    plugins: [react(), tailwindcss(), seoTags(env.VITE_SITE_URL ?? '')],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (id.includes('node_modules/motion') || id.includes('node_modules/framer-motion')) return 'motion'
            if (id.includes('node_modules/react')) return 'react'
          },
        },
      },
    },
  }
})
