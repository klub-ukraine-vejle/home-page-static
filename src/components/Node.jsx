import { useHref } from './PageContext.js'

// Teaser used in the front page list: title link, summary and a "Read more" link.
// `title` is the node name (hidden RDFa name, link title), `heading` the visible heading when it differs,
// `about` the node's RDFa path, `lang` the language of the link and `readMore` its label.
export function NodeTeaser({ id, about, title, heading = title, to, lang, readMore = 'Read more', sticky = false, children }) {
  const href = useHref()

  return (
    <div className="views-row">
      <article
        data-history-node-id={id}
        role="article"
        about={about}
        typeof="schema:WebPage"
        className={`node node--type-page node--promoted${sticky ? ' node--sticky' : ''} node--view-mode-teaser`}
      >
        <header>
          <span property="schema:name" content={title} className="hidden" />
          {' '}
          <div className="node__top-wrapper">
            <h2 className="node__title">
              <a href={href(to)} rel="bookmark">
                {' '}
                <span property="schema:name">{heading}</span>
                {' '}
              </a>
            </h2>
          </div>
        </header>
        <div className="node__content">
          <div className="text-content clearfix field field--name-field-summary field--type-text-long field--label-hidden field__item">
            {children}
          </div>
          <ul className="links inline">
            <li>
              <a href={href(to)} rel="tag" title={title} hrefLang={lang}>
                {readMore}
                <span className="visually-hidden">{` about ${title}`}</span>
              </a>
            </li>
          </ul>
        </div>
      </article>
    </div>
  )
}

export function FrontpageView({ children }) {
  return (
    <div className="views-element-container">
      <div className="view view-frontpage view-id-frontpage view-display-id-page_1 grid-full layout--pass--content-narrow ie11-autorow">
        <div className="view-content">{children}</div>
      </div>
    </div>
  )
}

// Full node page body. `title` is the hidden RDFa name, `lang` the node's own language when it
// differs from the page, and `children` the node's body text.
export function NodeFull({ id, about, title, lang, sticky = false, children }) {
  return (
    <article
      data-history-node-id={id}
      role="article"
      about={about}
      typeof="schema:WebPage"
      lang={lang}
      className={`node node--type-page node--promoted${sticky ? ' node--sticky' : ''} node--view-mode-full`}
    >
      <header className="">
        <span property="schema:name" content={title} className="hidden" />
      </header>
      <div className="node__content">
        <div
          property="schema:text"
          className="text-content clearfix field field--name-body field--type-text-with-summary field--label-hidden field__item"
        >
          {children}
        </div>
      </div>
    </article>
  )
}
