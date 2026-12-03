import { Checkbox } from '@sanity/ui'

<Checkbox
  id="newsletter"
  checked={subscribed}
  onChange={(e) => setSubscribed(e.currentTarget.checked)}
/>
<label htmlFor="newsletter">Subscribe to the newsletter</label>
