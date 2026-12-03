// ✓ — meaningful image: item has no adjacent text describing it
<List.ItemImage src="/user.jpg" alt="Jane Doe" />

// ✓ — decorative: adjacent title already describes the item
<List.ItemImage src="/thumb.jpg" alt="" />

// ✗ — do not override dimensions
<List.ItemImage src="/thumb.jpg" alt="" style={{ width: 80, height: 80 }} />
