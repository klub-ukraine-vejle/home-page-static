// The site behaviours (sticky header, menus) and the
// Font Awesome kit are the original scripts. They are loaded once React has
// hydrated so they never touch the DOM before React owns it.
const FONT_AWESOME = [
  'https://use.fontawesome.com/releases/v6.1.0/js/all.js',
  'https://use.fontawesome.com/releases/v6.1.0/js/v4-shims.js',
]

const SITE_SCRIPTS = [
  'core/misc/polyfills/element.matches6a51.js?v=9.4.5',
  'core/misc/polyfills/element.closest6a51.js?v=9.4.5',
  'core/misc/polyfills/nodelist.foreach6a51.js?v=9.4.5',
  'core/assets/vendor/css-escape/css.escapea474.js?v=1.5.1',
  'core/assets/vendor/once/once.minf700.js?v=1.0.1',
  'core/misc/drupalSettingsLoader6a51.js?v=9.4.5',
  'core/misc/drupal6a51.js?v=9.4.5',
  'core/assets/vendor/tabbable/index.umd.minbcdc.js?v=5.3.2',
  'core/themes/olivero/js/checkbox6a51.js?v=9.4.5',
  'core/themes/olivero/js/navigation-utils6a51.js?v=9.4.5',
  'core/themes/olivero/js/navigation6a51.js?v=9.4.5',
  'core/themes/olivero/js/second-level-navigation6a51.js?v=9.4.5',
  'core/themes/olivero/js/nav-resize6a51.js?v=9.4.5',
  // Must run last: it attaches all behaviours registered above.
  'core/misc/drupal.init6a51.js?v=9.4.5',
]

let started = false

function append(src, attrs = {}) {
  const script = document.createElement('script')
  script.src = src
  script.async = false
  Object.assign(script, attrs)
  document.body.appendChild(script)
}

export function loadLegacyScripts(base = '') {
  if (started) return
  started = true
  FONT_AWESOME.forEach((src) => append(src, { defer: true, crossOrigin: 'anonymous' }))
  SITE_SCRIPTS.forEach((src) => append(base + src))
}
