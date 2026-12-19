import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { renderShell } from './shell.js'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')

for (const entry of fs.readdirSync(dist, { recursive: true })) {
  if (path.basename(entry) === '.DS_Store') fs.rmSync(path.join(dist, entry))
}

const { pages } = JSON.parse(fs.readFileSync(path.join(root, 'scripts/page-meta.json'), 'utf8'))
// Vite 5+ writes the manifest to .vite/, older versions to the output root.
const manifestFile = ['.vite/manifest.json', 'manifest.json']
  .map((name) => path.join(dist, name))
  .find((file) => fs.existsSync(file))
const manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf8'))
const entry = Object.values(manifest).find((chunk) => chunk.isEntry)
const { render } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')))

for (const [route, meta] of Object.entries(pages)) {
  const html = renderShell({
    route,
    meta,
    appHtml: render(meta.component),
    scriptSrc: `${meta.base}${entry.file}`,
  })
  const file = path.join(dist, route)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, html)
  console.log('prerendered', route)
}
