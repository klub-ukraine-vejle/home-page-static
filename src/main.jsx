import { createRoot, hydrateRoot } from 'react-dom/client'

const pages = import.meta.glob('./pages/*.jsx')
const container = document.getElementById('root')

pages[`./pages/${container.dataset.page}.jsx`]().then(({ default: Page }) => {
  // Built pages are prerendered and hydrated; the dev server renders the same markup.
  if (container.hasChildNodes()) {
    hydrateRoot(container, <Page />)
  } else {
    createRoot(container).render(<Page />)
  }
})
