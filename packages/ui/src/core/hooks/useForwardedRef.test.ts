import {describe, expect, test} from 'vitest'

import {useForwardedRef} from './useForwardedRef'

describe('useForwardedRef', () => {
  test('throws when called', () => {
    expect(
      () =>
        // @ts-expect-error -- `useForwardedRef` was removed, so calling it fails type checking
        useForwardedRef(), // oxlint-disable-line no-deprecated
    ).toThrow(
      '`useForwardedRef` was removed in @sanity/ui v4. Use `useRef` and `useImperativeHandle` instead.',
    )
  })
})
