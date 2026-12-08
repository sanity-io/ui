import {Box, Grid} from '@sanity/ui'
import type {CSSProperties} from 'react'

// Acceptable — no prop for arbitrary string-based grid template
export function Correct1() {
  return <Grid style={{gridTemplateColumns: 'auto 1fr auto'}} />
}

// Acceptable — position offsets for custom absolute positioned elements
export function Correct2() {
  return <Box position="absolute" style={{top: '50%', transform: 'translateY(-50%)'}} />
}

// Acceptable — CSS custom property override for a specific instance
export function Correct3() {
  return <Box style={{'--border-color': 'var(--blue-500)'} as CSSProperties} />
}
