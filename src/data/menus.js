// Main navigation of each page, in the exact state it had in the original site.
// Pages that shared the same menu share one definition.

export const indexPageMenu = [
  {
    title: 'Про нас',
    path: 'node/1',
    to: 'uk/node/1.html',
    children: [{ title: 'Річні збори клубу 2022', path: 'node/9', to: 'uk/node/9.html' }],
  },
  { title: 'Школа', path: 'node/7', to: 'uk/school.html' },
  { title: 'Зустрічі українців', path: 'node/8', to: 'uk/regular-meetings.html' },
]

export const ukPageMenu = [
  { title: 'Про нас', path: 'node/1', to: 'uk/node/1.html', hasChildren: true },
  { title: 'Школа', path: 'node/7', to: 'uk/school.html' },
]

export const daPageMenu = [
  { title: 'HJÆLP TIL UKRAINE', path: 'node/6', to: 'da/node/6.html' },
]

export const ukNode1Menu = [
  { title: 'Про нас', path: 'node/1', to: 'uk/node/1.html', trail: true, current: true, hasChildren: true },
  { title: 'Школа', path: 'node/7', to: 'uk/school.html' },
]

export const ukNode7Menu = [
  {
    title: 'Про нас',
    path: 'node/1',
    to: 'uk/node/1.html',
    children: [{ title: 'Річні збори клубу 2022', path: 'node/9', to: 'uk/node/9.html' }],
  },
  { title: 'Школа', path: 'node/7', to: 'uk/school.html', trail: true, current: true },
]

export const ukSchoolMenu = [
  { title: 'Про нас', path: 'node/1', to: 'uk/node/1.html', hasChildren: true },
  { title: 'Школа', path: 'node/7', to: 'uk/school.html', trail: true, current: true },
]

export const daNode6Menu = [
  { title: 'HJÆLP TIL UKRAINE', path: 'node/6', to: 'da/node/6.html', trail: true, current: true },
]
