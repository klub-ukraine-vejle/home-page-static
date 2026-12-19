import { Fragment } from 'react'
import { useHref } from './PageContext.js'

const LANGUAGES = [
  { code: 'da', label: 'Danish' },
  { code: 'uk', label: 'Ukrainian' },
]

// `path` is the system path of the page; `targets` maps a language to the same page in that language.
export default function LanguageSwitcher({ lang, path, targets }) {
  const href = useHref()

  return (
    <div
      className="language-switcher-language-url block block-language block-language-blocklanguage-interface"
      id="block-languageswitcher-2"
      role="navigation"
    >
      <div className="block__content">
        <ul className="links">
          {LANGUAGES.map(({ code, label }, index) => {
            const active = code === lang
            return (
              <Fragment key={code}>
                {index > 0 && ' '}
                <li
                  hrefLang={code}
                  data-drupal-link-system-path={path}
                  className={active ? 'is-active' : undefined}
                >
                  <a
                    href={href(targets[code])}
                    className={active ? 'language-link is-active' : 'language-link'}
                    hrefLang={code}
                    data-drupal-link-system-path={path}
                  >
                    {label}
                  </a>
                </li>
              </Fragment>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
