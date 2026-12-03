import type {ComponentProps, ElementType, ReactNode} from 'react'

import type {PropDef} from '../../types/PropDef'
import {TOAST_TONE, type ToastTone} from '../../types/Toast'

/** @internal */
export interface ToastOwnProps {
  /** A short title to be shown on the Toast */
  title: string
  /** An optional brief description, used to provide supplemental information or context */
  description?: string
  /** If true, users can dismiss the Toast manually via a close button */
  closable?: boolean
  /** Optional icon for the Toast */
  icon?: ElementType | ReactNode
  /** A subset of the global tones. Has accessibility implications - please see the Toast docs. */
  tone?: ToastTone
  /** Called when the user clicks the close button or the toast’s duration elapses. */
  onClose?: () => void
}

/** @internal */
export interface ToastProps
  extends Omit<ComponentProps<'div'>, keyof ToastOwnProps | 'children'>, ToastOwnProps {
  /** Time in ms before the Toast closes. Shows a progress bar when finite. */
  duration?: number
  /** When the Toast was last pushed or updated. A change restarts the timer and progress bar. */
  updatedAt?: number
}

export const toastProps: Record<string, PropDef> = {
  title: {
    type: 'string',
  },
  description: {
    type: 'string',
  },
  closable: {
    type: 'boolean',
  },
  icon: {
    type: 'string',
  },
  tone: {
    type: 'union',
    className: 'tone',
    values: TOAST_TONE,
  },
}
