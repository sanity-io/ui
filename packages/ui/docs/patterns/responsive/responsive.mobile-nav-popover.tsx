// How AppShell works on mobile:
// - DESKTOP_QUERY matches the breakpoint table at index [3], 900px. Below it is tablet and mobile.
// - useState(matchesDesktop) starts in the right mode, so the first render has no flash of the wrong nav.
// - The onChange handler closes the Popover when the viewport widens, because the inline nav replaces it.
// - closeNav calls hidePopover() by id, so picking an item closes the Popover.
// - Escape and outside clicks close the Popover natively. No Escape handler is needed.
// - flexBasis 260px and flexShrink 0 keep the sidebar at 260px from 900px up.
// - tone="neutral" gives the theme-aware background. Do not add a background fallback such as #fff; it breaks dark mode.
// - {!isDesktop && <Popover>} limits the menu button to mobile and tablet.

import {MenuIcon} from '@sanity/icons/Menu'
import {Box, Flex, IconButton, Popover} from '@sanity/ui'
import {useEffect, useState} from 'react'
import type {ReactNode} from 'react'

const DESKTOP_QUERY = '(min-width: 900px)'
const NAV_ID = 'app-nav'

function matchesDesktop() {
  return typeof window !== 'undefined' && window.matchMedia(DESKTOP_QUERY).matches
}

const closeNav = () => document.getElementById(NAV_ID)?.hidePopover()

export function AppShell({
  nav,
  children,
}: {
  nav: (closeNav: () => void) => ReactNode
  children: ReactNode
}) {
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
    <Flex minHeight="100dvh">
      {isDesktop && (
        <Flex
          flexDirection="column"
          flexBasis="260px"
          flexShrink={0}
          tone="neutral"
          borderRight
          overflowY="auto"
        >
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
