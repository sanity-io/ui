{/* Default — full width, good for list rows and Cards */}
<PressArea onClick={handleSelect}>
  <Card>...</Card>
</PressArea>

{/* Shrink to content — wrap in a sized parent */}
<Box width="fit-content">
  <PressArea onClick={handleToggle}>
    <Icon icon={MenuIcon} />
  </PressArea>
</Box>
