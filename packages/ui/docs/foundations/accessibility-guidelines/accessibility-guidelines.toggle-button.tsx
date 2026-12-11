import {ChevronDownIcon} from '@sanity/icons/ChevronDown'
import {Box, Button, Text} from '@sanity/ui'
import {useState} from 'react'

export function Example() {
  const [open, setOpen] = useState(false)

  return (
    <Box>
      <Button
        aria-controls="details-panel"
        aria-expanded={open}
        iconEnd={ChevronDownIcon}
        onClick={() => setOpen(!open)}
        text="Details"
      />
      {open && (
        <Box id="details-panel" padding={3}>
          <Text>The panel content goes here.</Text>
        </Box>
      )}
    </Box>
  )
}
