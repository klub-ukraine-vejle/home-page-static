import { createElement } from 'react'
import { renderToString } from 'react-dom/server'

const pages = import.meta.glob('./pages/*.jsx', { eager: true })

export function render(component) {
  const html = renderToString(createElement(pages[`./pages/${component}.jsx`].default))
  // React 19 adds image preload hints to the markup; the original pages have none.
  return html.replace(/<link rel="preload" as="image"[^>]*>/g, '')
}
