import type {ReactNode} from 'react'

import type {ToastTone} from '../../types/Toast'
import type {ToastOwnProps} from './toast.props'

/** @beta */
export type ToastParams = ToastOwnProps & {
  /** Use an existing id to update an existing Toast */
  id?: string
  /** Time in ms before the toast is dismissed */
  duration?: number
}

/** @internal */
export type ToastEntry = ToastParams & {
  id: string
  duration: number
  tone: ToastTone
  updatedAt: number
}

/** @internal */
export interface ToasterItemProps {
  entry: ToastEntry
  onDismiss: (id: string, item: HTMLLIElement | null) => void
  paused: boolean
}

/** @beta */
export interface ToastContextValue {
  /** Returns the id of the created toast */
  push: (params: ToastParams) => string
}

/** @beta */
export interface ToasterProps {
  children?: ReactNode
}
