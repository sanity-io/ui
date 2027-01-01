'use client'

import {createContext, useContext, useState, type ReactNode} from 'react'

const PortalContainerContext = createContext<HTMLElement | null>(null)

export function usePortalContainer(): HTMLElement | null {
  return useContext(PortalContainerContext)
}

export interface PortalProviderProps {
  children: ReactNode
}

/**
 * Renders a `data-sui-portal` container for floating UI (`portal={true}` on Tooltip, Popover, Menu).
 * Place it inside a scoped CSS wrapper so portaled content inherits scoped custom properties.
 */
export function PortalProvider({children}: PortalProviderProps) {
  const [container, setContainer] = useState<HTMLElement | null>(null)

  return (
    <PortalContainerContext.Provider value={container}>
      {children}
      <div ref={setContainer} data-sui-portal="" aria-hidden="true" />
    </PortalContainerContext.Provider>
  )
}
