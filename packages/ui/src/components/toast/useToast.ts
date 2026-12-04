import {createContext, useContext} from 'react'

import type {ToastContextValue} from './toaster.props'

/** @internal */
export const ToastContext = createContext<ToastContextValue | null>(null)

ToastContext.displayName = 'ToastContext'

/** @beta */
export function useToast(): ToastContextValue {
  const context = useContext(ToastContext)

  if (!context) {
    throw new Error('useToast must be called inside <Toaster>')
  }

  return context
}
