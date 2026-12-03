// 1 col → 2 col at 600px → 3 col at 1200px
<Grid
  gridTemplateColumns={['1fr', '1fr', '1fr 1fr', '1fr 1fr', 'repeat(3, 1fr)']}
  gap={[2, undefined, 3]}
>
