import {useEffect, useState} from 'react'

const DESKTOP_QUERY = '(min-width: 900px)'

function matchesDesktop() {
  return typeof window !== 'undefined' && window.matchMedia(DESKTOP_QUERY).matches
}

// Close every open secondary panel when the viewport is, or narrows to, mobile
export function usePanelsOnResize() {
  // Read the viewport on the first render, so a mobile first load starts closed
  const [isDesktop, setIsDesktop] = useState(matchesDesktop)
  const [sidebarOpen, setSidebarOpen] = useState(matchesDesktop)
  const [inspectorOpen, setInspectorOpen] = useState(matchesDesktop)

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY)
    const apply = (desktop: boolean) => {
      setIsDesktop(desktop)
      if (!desktop) {
        setSidebarOpen(false)
        setInspectorOpen(false) // close every secondary panel on mobile
      }
    }
    apply(mq.matches) // cover a first load that happens after the initial render
    const onChange = (e: MediaQueryListEvent) => apply(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return {isDesktop, sidebarOpen, inspectorOpen}
}
