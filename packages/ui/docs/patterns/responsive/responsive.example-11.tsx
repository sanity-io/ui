import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Box, Flex, IconButton, Popover } from '@sanity/ui'
import { MenuIcon } from '@sanity/icons/Menu'

const DESKTOP_QUERY = '(min-width: 900px)'
const NAV_ID = 'app-nav'

function matchesDesktop() {
  return typeof window !== 'undefined' && window.matchMedia(DESKTOP_QUERY).matches
}

const closeNav = () => document.getElementById(NAV_ID)?.hidePopover()

export function AppShell({ nav, children }: { nav: (closeNav: () => void) => ReactNode; children: ReactNode }) {
  const [isDesktop, setIsDesktop] = useState(matchesDesktop)

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY)
    const onChange = (e: MediaQueryListEvent) => {
      setIsDesktop(e.matches)
      if (e.matches) closeNav() // the inline nav replaces the Popover on desktop
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const navContent = (
    <Box as="nav" aria-label="Main navigation" padding={2}>
      {nav(closeNav)}
    </Box>
  )

  return (
    <Flex minHeight="100vh">
      {isDesktop && (
        <Flex flexDirection="column" flexBasis="260px" flexShrink={0} tone="neutral" borderRight overflowY="auto">
          {navContent}
        </Flex>
      )}

      <Flex as="main" id="main" flexGrow={1} flexBasis="0" minWidth="0" overflow="hidden">
        {!isDesktop && (
          <Popover id={NAV_ID}>
            <Popover.Trigger>
              <IconButton icon={MenuIcon} level="tertiary" aria-label="Show navigation" />
            </Popover.Trigger>
            <Popover.Content placement="bottom-start">{navContent}</Popover.Content>
          </Popover>
        )}
        {children}
      </Flex>
    </Flex>
  )
}
