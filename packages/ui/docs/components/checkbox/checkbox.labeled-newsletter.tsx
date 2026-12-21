import {Checkbox} from '@sanity/ui'
import {useState} from 'react'

export function Example() {
  const [subscribed, setSubscribed] = useState(false)

  return (
    <>
      <Checkbox
        id="newsletter"
        checked={subscribed}
        onChange={(e) => setSubscribed(e.currentTarget.checked)}
      />
      <label htmlFor="newsletter">Subscribe to the newsletter</label>
    </>
  )
}
