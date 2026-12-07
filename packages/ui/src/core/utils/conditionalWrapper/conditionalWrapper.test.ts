import {describe, expect, test} from 'vitest'

import {ConditionalWrapper} from './conditionalWrapper'

describe('ConditionalWrapper', () => {
  test('throws when called', () => {
    expect(
      () =>
        // @ts-expect-error -- `ConditionalWrapper` was removed, so calling it fails type checking
        ConditionalWrapper(), // oxlint-disable-line no-deprecated
    ).toThrow(
      '`ConditionalWrapper` was removed in @sanity/ui v4. Inline the conditional wrapping logic instead.',
    )
  })
})
