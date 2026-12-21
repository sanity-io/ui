import {AvatarCounter} from '@sanity/ui'

// ✗ without a label, screen readers announce "+ 3 more"
// ✓ the label says what the number counts
export function Example() {
  return <AvatarCounter count={3} aria-label="3 more reviewers" />
}
