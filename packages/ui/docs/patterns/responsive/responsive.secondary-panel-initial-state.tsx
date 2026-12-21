import {useState} from 'react'

const DESKTOP_QUERY = '(min-width: 900px)'

function matchesDesktop() {
  return typeof window !== 'undefined' && window.matchMedia(DESKTOP_QUERY).matches
}

// @audit-ignore-start
// ✗ Inspector stays open on mobile — never hides
// @audit-ignore-end
export function useInspectorWrong() {
  return useState(true)
}

// ✓ Inspector defaults to closed on mobile, open on desktop
export function useInspectorCorrect() {
  return useState(matchesDesktop)
}
