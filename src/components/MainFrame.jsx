import { useHref } from './PageContext.js'

function Breadcrumb({ lang }) {
  const href = useHref()

  return (
    <div className="region region--breadcrumb grid-full layout--pass--content-medium ie11-autorow">
      <div id="block-klub-ukraine-breadcrumbs" className="block block-system block-system-breadcrumb-block">
        <div className="block__content">
          <nav className="breadcrumb" role="navigation" aria-labelledby="system-breadcrumb">
            <h2 id="system-breadcrumb" className="visually-hidden">
              Breadcrumb
            </h2>
            <div className="breadcrumb__content">
              <ol className="breadcrumb__list">
                <li className="breadcrumb__item">
                  <a href={href(`${lang}.html`)} className="breadcrumb__link">
                    Home
                  </a>
                </li>
              </ol>
            </div>
          </nav>
        </div>
      </div>
    </div>
  )
}

// Everything between the header and the footer. Node pages pass `title` (page heading)
// and `breadcrumb`; the front page leaves both out.
export default function MainFrame({ lang, title, breadcrumb = false, children }) {
  return (
    <div id="main-wrapper" className="layout-main-wrapper layout-container">
      <div id="main" className="layout-main">
        <div className="main-content">
          <a id="main-content" tabIndex="-1" />
          {' '}
          <div className="main-content__container container">
            <div className="region region--highlighted grid-full layout--pass--content-medium ie11-autorow" />
            {breadcrumb && <Breadcrumb lang={lang} />}
            <main role="main">
              <div className="region region--content-above grid-full layout--pass--content-medium ie11-autorow">
                <div id="block-klub-ukraine-page-title" className="block block-core block-page-title-block">
                  {title && (
                    <h1 className="title page-title">
                      <span property="schema:name">{title}</span>
                    </h1>
                  )}
                </div>
              </div>
              <div
                className="region region--content grid-full layout--pass--content-medium ie11-autorow"
                id="content"
              >
                <div id="block-klub-ukraine-content" className="block block-system block-system-main-block">
                  <div className="block__content">{children}</div>
                </div>
              </div>
            </main>
          </div>
        </div>
        <div className="social-bar" />
      </div>
    </div>
  )
}
