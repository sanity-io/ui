// 1 column
<Grid gridTemplateColumns="1fr" gap={3}>

// 2 equal columns
<Grid gridTemplateColumns="1fr 1fr" gap={3}>

// 3 equal columns
<Grid gridTemplateColumns="repeat(3, 1fr)" gap={3}>

// 4 equal columns
<Grid gridTemplateColumns="repeat(4, 1fr)" gap={3}>

// Auto-fit: fill row with as many columns as fit at min 240px
<Grid gridTemplateColumns="repeat(auto-fit, minmax(240px, 1fr))" gap={3}>

// Responsive: 1 col mobile → 2 col at 600px → 3 col at 1200px
<Grid
  gridTemplateColumns={['1fr', '1fr', '1fr 1fr', '1fr 1fr', 'repeat(3, 1fr)']}
  gap={3}
>
