import { useEffect } from 'react'
import Footer from './Footer.jsx'
import { PageContext } from './PageContext.js'
import { loadLegacyScripts } from '../legacy.js'

// `route` is the page's path in the built site (e.g. "uk/node/1.html"); links are made relative to it.
export default function Layout({ route, children }) {
  useEffect(() => {
    loadLegacyScripts(document.getElementById('root').dataset.base)
  }, [])

  return (
    <PageContext.Provider value={route}>
      <a href="#main-content" className="visually-hidden focusable skip-link">
        Skip to main content
      </a>
      <div className="dialog-off-canvas-main-canvas" data-off-canvas-main-canvas="">
        <div id="page-wrapper" className="page-wrapper">
          <div id="page">
            {children}
            <Footer />
            <div className="overlay" data-drupal-selector="overlay" />
          </div>
        </div>
      </div>
    </PageContext.Provider>
  )
}
