import { useEffect, useLayoutEffect, useRef, useState } from 'react'

export function useFitHeadline<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useLayoutEffect(() => {
    const el = ref.current
    const parent = el?.parentElement
    if (!el || !parent) return
    let alive = true

    const fit = () => {
      if (!alive) return
      if (window.matchMedia('(min-width: 768px)').matches) {
        el.style.fontSize = '100px'
        const width = el.offsetWidth
        const style = getComputedStyle(parent)
        const room = parent.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
        if (width > 0) el.style.fontSize = `${(100 * room) / width}px`
      } else {
        el.style.fontSize = ''
      }
      parent.style.setProperty('--mega', getComputedStyle(el).fontSize)
    }

    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(parent)
    void document.fonts.ready.then(fit)
    return () => {
      alive = false
      observer.disconnect()
    }
  }, [])

  return ref
}

const THEME_KEY = 'pallav-theme'

function initialDark() {
  try {
    const stored = localStorage.getItem(THEME_KEY)
    if (stored === 'dark' || stored === 'light') return stored === 'dark'
  } catch {
    // storage unavailable
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export function useTheme() {
  const [dark, setDark] = useState(initialDark)

  useEffect(() => {
    const theme = dark ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0e1015' : '#e8ebf1')
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch {
      // storage unavailable
    }
  }, [dark])

  return [dark, () => setDark((d) => !d)] as const
}
