import {describe, expect, test} from 'vitest'

import {useClickOutside} from './useClickOutside'

describe('useClickOutside', () => {
  test('throws when called', () => {
    expect(
      () =>
        // @ts-expect-error -- `useClickOutside` was removed, so calling it fails type checking
        useClickOutside(), // oxlint-disable-line no-deprecated
    ).toThrow('`useClickOutside` was removed in @sanity/ui v4. Use `useClickOutsideEvent` instead.')
  })
})
