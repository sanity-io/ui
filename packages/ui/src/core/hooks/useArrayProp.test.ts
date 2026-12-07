import {describe, expect, test} from 'vitest'

import {useArrayProp} from './useArrayProp'

describe('useArrayProp', () => {
  test('throws when called', () => {
    expect(
      () =>
        // @ts-expect-error -- `useArrayProp` was removed, so calling it fails type checking
        useArrayProp(), // oxlint-disable-line no-deprecated
    ).toThrow(
      '`useArrayProp` was removed in @sanity/ui v4. Use `Array.isArray(value) ? value : [value]` instead.',
    )
  })
})
