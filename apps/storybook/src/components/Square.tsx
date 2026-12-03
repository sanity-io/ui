import type {ComponentPropsWithRef} from 'react'

export function Square({children, style}: ComponentPropsWithRef<'div'>) {
  return (
    <div
      style={{
        border:
          '1px solid var(--sui-separator-low, light-dark(var(--sui-gray-200), var(--sui-gray-600)))',
        borderRadius: 'var(--sui-radius-2)',
        minHeight: 80,
        minWidth: 80,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
    >
      {children}
    </div>
  )
}
