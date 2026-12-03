{/* ✗ Inspector stays open on mobile — never hides */}
const [inspectorOpen, setInspectorOpen] = useState(true)

{/* ✓ Inspector defaults to closed on mobile, open on desktop */}
const [inspectorOpen, setInspectorOpen] = useState(matchesDesktop)
