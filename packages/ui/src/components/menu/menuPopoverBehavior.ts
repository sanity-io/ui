import {type KeyboardEvent, type MouseEvent, type PointerEvent} from 'react'

export function getTrigger(menu: HTMLElement) {
  for (const el of document.querySelectorAll<HTMLButtonElement>('[popovertarget]')) {
    if (el.popoverTargetElement === menu) return el
  }

  return null
}

export const handleTriggerClick = (e: MouseEvent<HTMLButtonElement>, shouldFocus?: boolean) => {
  const menu = e.currentTarget.popoverTargetElement

  if (!(menu instanceof HTMLElement)) {
    return
  }

  if (!menu.matches(':popover-open')) {
    e.preventDefault()
    menu.showPopover({source: e.currentTarget})

    if (!shouldFocus) {
      menu.querySelector<HTMLElement>('[role="menu"]')?.focus({focusVisible: false})
    }
  }

  if (shouldFocus) {
    const items = Array.from(menu.querySelectorAll<HTMLElement>('[role="menuitem"]'))
    items[0]?.focus()
  }
}

export const handleTriggerKeyDownOpen = (
  e: KeyboardEvent<HTMLButtonElement>,
  orientation: 'horizontal' | 'vertical' = 'vertical',
) => {
  if (e.altKey || e.ctrlKey || e.metaKey) {
    return
  }

  const menu = e.currentTarget.popoverTargetElement

  if (
    !(menu instanceof HTMLElement) ||
    (menu.matches(':popover-open') && orientation !== 'horizontal')
  ) {
    return
  }

  if (
    e.key === 'Enter' ||
    e.key === ' ' ||
    (orientation === 'horizontal' && e.key === 'ArrowRight') ||
    (orientation === 'vertical' && e.key === 'ArrowDown') ||
    (orientation === 'vertical' && e.key === 'ArrowUp')
  ) {
    e.preventDefault()
    menu.showPopover({source: e.currentTarget})

    const items = Array.from(menu.querySelectorAll<HTMLElement>('[role="menuitem"]'))
    const focusIndex = e.key === 'ArrowUp' ? items.length - 1 : 0
    items[focusIndex]?.focus()
  }
}

export const handleTriggerPointerEnterOpen = (e: PointerEvent<HTMLButtonElement>) => {
  const menu = e.currentTarget.popoverTargetElement

  if (!(menu instanceof HTMLElement) || menu.matches(':popover-open')) {
    return
  }

  menu.showPopover({source: e.currentTarget})
}

export const handlePopoverKeyDownClose = (
  e: KeyboardEvent<HTMLDivElement>,
  orientation: 'horizontal' | 'vertical' = 'vertical',
) => {
  const menu = e.currentTarget

  if (!menu.matches(':popover-open')) {
    return
  }

  if (orientation === 'horizontal' && e.key === 'ArrowLeft') {
    e.preventDefault()
    getTrigger(menu)?.focus()
    menu.hidePopover()
  }

  if (e.key === 'Tab') {
    for (
      let popover: HTMLElement | null = menu;
      popover?.matches(':popover-open');
      popover = getTrigger(popover)?.closest<HTMLElement>('[popover]:popover-open') || null
    ) {
      popover.hidePopover()
    }
  }
}

export function handleItemPointerEnterCloseActive(e: PointerEvent<HTMLButtonElement>) {
  const menu = e.currentTarget.closest('[role="menu"]')

  if (!(menu instanceof HTMLElement)) {
    return
  }

  for (const trigger of menu.querySelectorAll<HTMLButtonElement>('[popovertarget]')) {
    if (trigger === e.currentTarget) {
      continue
    }

    const popover = trigger.popoverTargetElement

    if (popover instanceof HTMLElement && popover.matches(':popover-open')) {
      popover.hidePopover()
    }
  }
}

export function handleItemPointerEnterFocus(e: PointerEvent<HTMLButtonElement>) {
  const menu = e.currentTarget.closest('[role="menu"]')

  if (!(menu instanceof HTMLElement)) {
    return
  }

  const active = document.activeElement

  if (active !== menu && active instanceof HTMLElement && menu.contains(active)) {
    menu.focus({focusVisible: false})
  }
}
