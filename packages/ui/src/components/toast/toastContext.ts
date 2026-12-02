import {createContext} from 'react'

import type {ToastContextValue} from './toaster.props'

export const ToastContext = createContext<ToastContextValue | null>(null)

ToastContext.displayName = 'ToastContext'
