import {createContext, useContext} from 'react'

import type {PopoverProps} from './popover-with-context.props'

export type PopoverContextValue = {
  anchorName: PopoverProps['anchorName']
  id: string
  open: boolean
  setOpen: (open: boolean) => void
}

export const PopoverContext = createContext<PopoverContextValue | null>(null)

export function usePopover(name: string) {
  const context = useContext(PopoverContext)

  if (!context) {
    throw new Error(`${name} must be rendered inside Popover`)
  }

  return context
}

export function usePopoverContext() {
  return useContext(PopoverContext)
}
