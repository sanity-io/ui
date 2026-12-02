import {useContext} from 'react'

import {ToastContext} from './toastContext'
import type {ToastContextValue} from './toaster.props'

/** @beta */
export function useToast(): ToastContextValue {
  const context = useContext(ToastContext)

  if (!context) {
    throw new Error('useToast must be called inside <Toaster>')
  }

  return context
}
