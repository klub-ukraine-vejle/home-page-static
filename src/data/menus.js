// Main navigation of each page, in the exact state it had in the original site.
// Pages that shared the same menu share one definition.

export const homeMenu = [
  {
    title: 'Про нас',
    path: 'node/1',
    to: 'uk/node/1.html',
    children: [{ title: 'Річні збори клубу 2022', path: 'node/9', to: 'uk/node/9.html' }],
  },
  { title: 'Школа', path: 'node/7', to: 'uk/school.html' },
]

export const ukMenu = [
  { title: 'Про нас', path: 'node/1', to: 'uk/node/1.html', hasChildren: true },
  { title: 'Школа', path: 'node/7', to: 'uk/school.html' },
]

export const daMenu = [
  { title: 'HJÆLP TIL UKRAINE', path: 'node/6', to: 'da/node/6.html' },
]

export const ukAboutMenu = [
  { title: 'Про нас', path: 'node/1', to: 'uk/node/1.html', trail: true, current: true, hasChildren: true },
  { title: 'Школа', path: 'node/7', to: 'uk/school.html' },
]

export const ukSchoolNodeMenu = [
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

export const daHelpUkraineMenu = [
  { title: 'HJÆLP TIL UKRAINE', path: 'node/6', to: 'da/node/6.html', trail: true, current: true },
]
