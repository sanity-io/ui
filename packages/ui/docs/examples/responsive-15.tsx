{/* ✓ Correct — undefined skips 360px, uses 'row' from 600px up */}
<Flex flexDirection={['column', undefined, 'row']} />

{/* ✗ Wrong — flexBasis falls back to auto from 360px to 599px */}
<Box flexBasis={['100%', undefined, '260px']} />

{/* ✓ Correct — every slot written */}
<Box flexBasis={['100%', '100%', '260px']} />
