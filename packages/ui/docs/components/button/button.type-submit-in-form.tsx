import {Button} from '@sanity/ui'

// @audit-ignore-start
// ✗ <Button text="Save" /> in a form. It defaults to type="button", so it does not submit
// @audit-ignore-end
// ✓ set type="submit" explicitly
export function Example({onSave}: {onSave: () => void}) {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        onSave()
      }}
    >
      <Button level="primary" type="submit" text="Save" />
    </form>
  )
}
