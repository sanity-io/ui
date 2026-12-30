import {DocsContainer, type DocsContainerProps} from '@storybook/addon-docs/blocks'
import {useEffect, useState} from 'react'
import {GLOBALS_UPDATED} from 'storybook/internal/core-events'
import type {Globals} from 'storybook/internal/types'
import {themes} from 'storybook/theming'

import {DEFAULT_THEME} from '../utils/theme'

function getTheme(globals: Globals | undefined): string {
  return typeof globals?.['theme'] === 'string' && globals['theme']
    ? globals['theme']
    : DEFAULT_THEME
}

export function DocsThemeContainer({
  children,
  context,
}: React.PropsWithChildren<DocsContainerProps>) {
  const [theme, setTheme] = useState(() => {
    const [story] = context.componentStories()
    return getTheme(story ? context.getStoryContext(story).globals : undefined)
  })

  useEffect(() => {
    const handleGlobalsUpdated = ({globals}: {globals: Globals}) => setTheme(getTheme(globals))
    context.channel.on(GLOBALS_UPDATED, handleGlobalsUpdated)
    return () => context.channel.off(GLOBALS_UPDATED, handleGlobalsUpdated)
  }, [context.channel])

  return (
    <DocsContainer theme={theme === 'dark' ? themes.dark : themes.light} context={context}>
      {children}
    </DocsContainer>
  )
}
