import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import agentReady from './agent-ready/integration.mjs'

export default defineConfig({
  site: 'https://bighornthreads.com',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      filter: (page) => ![
        '/demo/',
        '/preview/',
        '/catalog/search/',
        '/get-started/',
        '/product/',
        '/win/',
        '/thank-you/',
        '/404/',
        '/offers/safety-hoodie/',
        '/offers/embroidered-polos/',
        '/offers/custom-hoodies/',
        '/offers/winter-crew-hoodies/',
        '/offers/fleece-jacket/',
        '/offers/hi-vis/',
        '/blog/rush-order-shirts-las-vegas-2-day-3-day-options/',
        '/blog/screen-printing-vs-embroidery-construction/',
        '/industries/construction-trades/las-vegas/',
        '/safety-compliance/nevada-osha-heat-rules-2026/',
        '/safety-compliance/nfpa-70e-embroidery-guide/',
      ].some((path) => page.includes(path)),
    }),
    // AI-agent readiness: markdown copies, Content-Signal, Link headers, Pages _routes.json. Client site, so ai-train=no.
    agentReady({
      aiTrain: 'no',
      platform: 'cloudflare',
      routesExclude: [
        '/images/*', '/email/*', '/scripts/*', '/favicon.ico', '/favicon-16x16.png', '/favicon-32x32.png',
        '/favicon-48x48.png', '/apple-touch-icon.png', '/icon-192.png', '/icon-512.png', '/site.webmanifest',
      ],
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
})
