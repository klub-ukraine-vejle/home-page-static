import { useHref } from './PageContext.js'
import MainMenu from './MainMenu.jsx'
import LanguageSwitcher from './LanguageSwitcher.jsx'

// `menu` and `switcher` describe the page's navigation (see MainMenu and LanguageSwitcher).
export default function Header({ lang, menu, switcher }) {
  const href = useHref()

  return (
    <header id="header" className="site-header" data-drupal-selector="site-header" role="banner">
      <div className="site-header__fixable" data-drupal-selector="site-header-fixable">
        <div className="site-header__initial">
          <button
            className="sticky-header-toggle"
            data-drupal-selector="sticky-header-toggle"
            role="switch"
            aria-controls="site-header__inner"
            aria-label="Sticky header"
            aria-checked="false"
          >
            <span className="sticky-header-toggle__icon">
              {' '}
              <span />
              {' '}
              <span />
              {' '}
              <span />
              {' '}
            </span>
          </button>
        </div>
        <div
          id="site-header__inner"
          className="site-header__inner"
          data-drupal-selector="site-header-inner"
        >
          <div className="container site-header__inner__container">
            <div
              id="block-klub-ukraine-site-branding"
              className="site-branding--bg-white site-branding block block-system block-system-branding-block"
            >
              <div className="site-branding__inner">
                <a href={href(`${lang}.html`)} rel="home" className="site-branding__logo">
                  {' '}
                  <img src={href('sites/default/files/loho.jpg')} alt="Home" />
                  {' '}
                </a>
              </div>
            </div>
            <div className="header-nav-overlay" data-drupal-selector="header-nav-overlay" />
            <div className="mobile-buttons" data-drupal-selector="mobile-buttons">
              <button
                className="mobile-nav-button"
                data-drupal-selector="mobile-nav-button"
                aria-label="Main Menu"
                aria-controls="header-nav"
                aria-expanded="false"
              >
                <span className="mobile-nav-button__label">Menu</span>
                {' '}
                <span className="mobile-nav-button__icon" />
              </button>
            </div>
            <div id="header-nav" className="header-nav" data-drupal-selector="header-nav">
              <MainMenu lang={lang} items={menu} />
              <LanguageSwitcher lang={lang} path={switcher.path} targets={switcher.targets} />
              <div className="region region--secondary-menu" />
            </div>
          </div>
        </div>
        <div className="header-social">
          <a
            href="https://www.facebook.com/klub.ukraina"
            rel="noopener"
            target="_blank"
            title="Facebook page Klub Ukraina, Danmark"
          >
            {' '}
            <i className="fab fa-facebook fa-4x" />
            {' '}
          </a>
        </div>
      </div>
    </header>
  )
}
