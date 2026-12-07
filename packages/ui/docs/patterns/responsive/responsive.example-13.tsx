export const onChange = (e: MediaQueryListEvent) => {
  setIsDesktop(e.matches)
  if (!e.matches) {
    setSidebarOpen(false)
    setInspectorOpen(false) // close every secondary panel on resize to mobile
  }
}
