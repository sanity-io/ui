import {Button} from '@sanity/ui'

// ✗ <Button text="Save" /> in a form. It defaults to type="button", so it does not submit
// ✓ set type="submit" explicitly
export function Example({onSave}: {onSave: () => void}) {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        onSave()
      }}
    >
      <Button type="submit" text="Save" />
    </form>
  )
}
