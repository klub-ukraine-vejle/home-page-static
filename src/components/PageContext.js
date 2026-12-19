import { createContext, useContext } from 'react'

export const PageContext = createContext('index.html')

// Relative URL from the current page to a site-root path, like the original static export.
export function relativeHref(from, to) {
  const fromDir = from.split('/').slice(0, -1)
  const target = to.split('/')
  const file = target.pop()
  let common = 0
  while (common < fromDir.length && common < target.length && fromDir[common] === target[common]) common++
  return [...fromDir.slice(common).map(() => '..'), ...target.slice(common), file].join('/')
}

export function useHref() {
  const route = useContext(PageContext)
  return (to) => relativeHref(route, to)
}
