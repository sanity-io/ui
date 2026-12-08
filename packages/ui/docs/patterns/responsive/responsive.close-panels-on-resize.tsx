import {useEffect, useState} from 'react'

const DESKTOP_QUERY = '(min-width: 900px)'

// Close every open secondary panel when the viewport narrows to mobile
export function usePanelsOnResize() {
  const [isDesktop, setIsDesktop] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [inspectorOpen, setInspectorOpen] = useState(true)

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY)
    const onChange = (e: MediaQueryListEvent) => {
      setIsDesktop(e.matches)
      if (!e.matches) {
        setSidebarOpen(false)
        setInspectorOpen(false) // close every secondary panel on resize to mobile
      }
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return {isDesktop, sidebarOpen, inspectorOpen}
}
