import {Button} from '@sanity/ui'
import {useEffect, useState} from 'react'

function systemScheme(): 'light' | 'dark' {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function SchemeToggle() {
  // null means no override, so Sanity UI follows the reader's system setting.
  // color-scheme is only written once the reader picks a scheme.
  const [scheme, setScheme] = useState<'light' | 'dark' | null>(null)

  useEffect(() => {
    if (scheme) document.documentElement.style.colorScheme = scheme
  }, [scheme])

  return (
    <Button
      level="tertiary"
      text="Switch color scheme"
      onClick={() => setScheme((scheme ?? systemScheme()) === 'dark' ? 'light' : 'dark')}
    />
  )
}
