import { useState } from 'react'

// ✗ Inspector stays open on mobile — never hides
export function useInspectorWrong() {
  return useState(true)
}

// ✓ Inspector defaults to closed on mobile, open on desktop
export function useInspectorCorrect() {
  return useState(matchesDesktop)
}
