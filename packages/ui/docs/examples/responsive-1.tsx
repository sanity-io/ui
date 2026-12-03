{/* Acceptable — no prop for arbitrary string-based grid template */}
<Grid style={{ gridTemplateColumns: 'auto 1fr auto' }} />

{/* Acceptable — position offsets for custom absolute positioned elements */}
<Box position="absolute" style={{ top: '50%', transform: 'translateY(-50%)' }} />

{/* Acceptable — CSS custom property override for a specific instance */}
<Box style={{ '--border-color': 'var(--blue-500)' }} />
