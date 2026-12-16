import { Button } from '@sanity/ui'
import { useEffect, useState } from 'react'

export function SchemeToggle() {
  const [scheme, setScheme] = useState<'light' | 'dark'>('light')

  useEffect(() => {
    document.documentElement.style.colorScheme = scheme
  }, [scheme])

  return (
    <Button
      text={scheme === 'light' ? 'Dark mode' : 'Light mode'}
      onClick={() => setScheme(scheme === 'light' ? 'dark' : 'light')}
    />
  )
}
