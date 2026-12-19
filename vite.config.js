import fs from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { routes } from './src/routes.js'
import { renderShell } from './scripts/shell.js'

const { pages } = JSON.parse(fs.readFileSync(new URL('./scripts/page-meta.json', import.meta.url), 'utf8'))

// Serves every page at its original static path in dev, rendered by the same
// React components that the build prerenders.
function pagesDevServer() {
  return {
    name: 'klub-pages-dev-server',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = decodeURIComponent((req.url || '/').split('?')[0])
        const route = url.replace(/^\//, '') || 'index.html'
        if (!Object.hasOwn(routes, route)) return next()
        try {
          const { render } = await server.ssrLoadModule('/src/entry-server.jsx')
          const meta = pages[route]
          const html = renderShell({ route, meta, appHtml: render(meta.component), scriptSrc: '/src/main.jsx' })
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
          res.end(await server.transformIndexHtml(url, html))
        } catch (error) {
          server.ssrFixStacktrace(error)
          next(error)
        }
      })
    },
  }
}

export default defineConfig(({ command }) => ({
  base: command === 'build' ? './' : '/',
  appType: 'custom',
  plugins: [react(), pagesDevServer()],
  server: { port: 3000 },
  build: {
    manifest: true,
    rollupOptions: { input: 'src/main.jsx' },
  },
}))

