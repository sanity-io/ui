{/* Single value — applies at all breakpoints */}
<Box padding={3} />

{/* Array — different value per breakpoint */}
<Box padding={[2, undefined, 3, 4]} />
{/*         ^    ^          ^  ^
            base 360px      600px 900px   */}
