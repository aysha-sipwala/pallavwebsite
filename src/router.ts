import { useEffect, useState } from 'react'

export type Route = 'home' | 'work'

const read = (): Route => (window.location.hash.startsWith('#/work') ? 'work' : 'home')

/** Hash routing keeps the site working on any static host without rewrite rules. */
export function useRoute() {
  const [route, setRoute] = useState<Route>(read)

  useEffect(() => {
    const onChange = () => {
      setRoute(read())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}
