import {describe, expect, test} from 'vitest'

import {useElementRect} from './useElementRect'

describe('useElementRect', () => {
  test('throws when called', () => {
    expect(
      () =>
        // @ts-expect-error -- `useElementRect` was removed, so calling it fails type checking
        useElementRect(), // oxlint-disable-line no-deprecated
    ).toThrow('`useElementRect` was removed in @sanity/ui v4. Use `useElementSize` instead.')
  })
})
