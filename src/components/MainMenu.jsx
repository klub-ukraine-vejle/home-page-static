import { Fragment } from 'react'
import { useHref } from './PageContext.js'

const BLOCK = {
  uk: {
    id: 'block-klub-ukraine-main-menu',
    className: 'primary-nav block block-menu navigation menu--main',
    title: 'Main navigation',
  },
  da: {
    id: 'block-mainnavigationda',
    className: 'block block-menu navigation menu--main-navigation-da',
    title: 'Main navigation da',
  },
}

const classes = (...names) => names.filter(Boolean).join(' ')

function MenuItem({ item, level, index }) {
  const href = useHref()
  const children = item.children ?? []
  const hasChildren = item.hasChildren || children.length > 0
  const submenuId = `primary-menu-item-${index + 1}`
  const itemClass = `primary-nav__menu-item--level-${level}`
  const linkClass = `primary-nav__menu-link--level-${level}`

  return (
    <li
      className={classes(
        'primary-nav__menu-item primary-nav__menu-item--link',
        itemClass,
        item.trail && 'primary-nav__menu-item--active-trail',
        hasChildren && 'primary-nav__menu-item--has-children',
      )}
      data-drupal-selector={hasChildren ? 'primary-nav-menu-item-has-children' : undefined}
    >
      <a
        href={href(item.to)}
        className={classes(
          'primary-nav__menu-link primary-nav__menu-link--link',
          linkClass,
          item.trail && 'primary-nav__menu-link--active-trail',
          hasChildren && 'primary-nav__menu-link--has-children',
          item.current && 'is-active',
        )}
        data-drupal-selector={level === 1 ? 'primary-nav-menu-link-has-children' : undefined}
        data-drupal-link-system-path={item.path}
      >
        {' '}
        <span className={`primary-nav__menu-link-inner primary-nav__menu-link-inner--level-${level}`}>
          {item.title}
        </span>
        {' '}
      </a>
      {children.length > 0 && (
        <>
          {' '}
          <button
            className="primary-nav__button-toggle"
            data-drupal-selector="primary-nav-submenu-toggle-button"
            aria-controls={submenuId}
            aria-expanded="false"
            aria-hidden="true"
            tabIndex="-1"
          >
            <span className="visually-hidden">{`${item.title} sub-navigation`}</span>
            {' '}
            <span className="icon--menu-toggle" />
          </button>
          {' '}
          <span data-drupal-selector="primary-nav-menu-🥕" className="primary-nav__menu-🥕" />
          {' '}
          <ul
            className="menu primary-nav__menu primary-nav__menu--level-2"
            data-drupal-selector="primary-nav-menu--level-2"
            id={submenuId}
          >
            <MenuItems items={children} level={2} />
          </ul>
        </>
      )}
    </li>
  )
}

function MenuItems({ items, level }) {
  return items.map((item, index) => (
    <Fragment key={item.to}>
      {index > 0 && ' '}
      <MenuItem item={item} level={level} index={index} />
    </Fragment>
  ))
}

export default function MainMenu({ lang, items }) {
  const block = BLOCK[lang]

  return (
    <nav
      id={block.id}
      className={block.className}
      aria-labelledby={`${block.id}-menu`}
      role="navigation"
    >
      <h2 className="visually-hidden block__title" id={`${block.id}-menu`}>
        {block.title}
      </h2>
      <ul
        className="menu primary-nav__menu primary-nav__menu--level-1"
        data-drupal-selector="primary-nav-menu--level-1"
      >
        <MenuItems items={items} level={1} />
      </ul>
    </nav>
  )
}
