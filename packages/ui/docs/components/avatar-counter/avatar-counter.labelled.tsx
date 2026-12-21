import {AvatarCounter} from '@sanity/ui'

// @audit-ignore-start
// ✗ without a label, screen readers announce "+ 3 more"
// @audit-ignore-end
// ✓ the label says what the number counts
export function Example() {
  return <AvatarCounter count={3} aria-label="3 more reviewers" />
}
