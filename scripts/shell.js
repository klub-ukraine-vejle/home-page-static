const escapeAttr = (value) => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;')

export function renderShell({ route, meta, appHtml, scriptSrc }) {
  const htmlAttrs = Object.entries(meta.htmlAttrs)
    .map(([key, value]) => `${key}="${escapeAttr(value)}"`)
    .join(' ')

  return `<!DOCTYPE html>
<html ${htmlAttrs}>
<head>
${meta.head}
</head>
<body class="${escapeAttr(meta.bodyClass)}">
<div id="root" data-page="${meta.component}" data-base="${meta.base}">${appHtml}</div>
<script type="application/json" data-drupal-selector="drupal-settings-json">${meta.settings}</script>
<script type="module" src="${scriptSrc}"></script>
</body>
</html>
`
}
