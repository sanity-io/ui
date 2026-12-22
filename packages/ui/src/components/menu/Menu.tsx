import {ChevronRightIcon} from '@sanity/icons/ChevronRight'
import clsx from 'clsx'
import {
  createContext,
  useContext,
  type ElementType,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from 'react'

import {handleKeyDownFocus} from '../../utils/handleKeyDownFocus'
import {suffixClassName} from '../../utils/suffixClassName'
import {Divider} from '../divider/Divider'
import {Flex} from '../flex/Flex'
import {Icon} from '../icon/Icon'
import {List} from '../list/List'
import {Popover} from '../popover/Popover'
import {
  type MenuButtonProps,
  type MenuContentProps,
  type MenuDividerProps,
  type MenuProps,
  type MenuSubmenuProps,
  type MenuTriggerProps,
} from './menu.props'

const menuClassName = suffixClassName('sui-Menu')
const menuButtonClassName = suffixClassName('sui-MenuButton')
const menuSubmenuClassName = suffixClassName('sui-MenuSubmenu')

const MenuSubmenuContext = createContext(false)

function getTrigger(menu: HTMLElement) {
  for (const el of document.querySelectorAll<HTMLButtonElement>('[popovertarget]')) {
    if (el.popoverTargetElement === menu) return el
  }

  return null
}

function closePopovers(from: HTMLElement | null) {
  for (let popover: HTMLElement | null = from; popover;) {
    const componentName = popover.getAttribute('data-ui')

    if (
      (componentName !== 'Menu' && componentName !== 'MenuSubmenu') ||
      !popover.matches(':popover-open')
    ) {
      break
    }

    popover.hidePopover()

    const parent = getTrigger(popover)?.closest<HTMLElement>('[popover]:popover-open')
    const parentComponentName = parent?.getAttribute('data-ui')

    if (
      !(parent instanceof HTMLElement) ||
      (parentComponentName !== 'Menu' && parentComponentName !== 'MenuSubmenu')
    ) {
      break
    }

    popover = parent
  }
}

const handleTriggerClick = (e: MouseEvent<HTMLButtonElement>, shouldFocus?: boolean) => {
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

const handleTriggerKeyDownOpen = (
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

const handleTriggerPointerEnterOpen = (e: PointerEvent<HTMLButtonElement>) => {
  const menu = e.currentTarget.popoverTargetElement

  if (!(menu instanceof HTMLElement) || menu.matches(':popover-open')) {
    return
  }

  menu.showPopover({source: e.currentTarget})
}

const handlePopoverKeyDownClose = (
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
    closePopovers(menu)
  }
}

function handleItemClick(e: MouseEvent<HTMLButtonElement>) {
  if (e.currentTarget.popoverTargetElement) {
    return
  }

  closePopovers(e.currentTarget.closest<HTMLElement>('[popover]:popover-open'))
}

function handleItemPointerEnterCloseActive(e: PointerEvent<HTMLButtonElement>) {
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

function handleItemPointerEnterFocus(e: PointerEvent<HTMLButtonElement>) {
  const menu = e.currentTarget.closest('[role="menu"]')

  if (!(menu instanceof HTMLElement)) {
    return
  }

  const active = document.activeElement

  if (active !== menu && active instanceof HTMLElement && menu.contains(active)) {
    menu.focus({focusVisible: false})
  }
}

const menuTriggerProps = {
  'aria-haspopup': 'menu',
  'onClick': handleTriggerClick,
  'onKeyDown': handleTriggerKeyDownOpen,
} as const

const submenuMenuTriggerProps = {
  'popoverTargetAction': 'show',
  'aria-haspopup': 'menu',
  'onPointerEnter': handleTriggerPointerEnterOpen,
  'onKeyDown': (e: KeyboardEvent<HTMLButtonElement>) => {
    handleTriggerKeyDownOpen(e, 'horizontal')
  },
  'onClick': (e: MouseEvent<HTMLButtonElement>) => handleTriggerClick(e, true),
  'end': <Icon icon={ChevronRightIcon} size={1} trim />,
} as const

function MenuRoot({children, ...props}: MenuProps) {
  return <Popover {...props}>{children}</Popover>
}

function MenuTrigger({children}: MenuTriggerProps) {
  const submenu = useContext(MenuSubmenuContext)
  const triggerProps = submenu ? submenuMenuTriggerProps : menuTriggerProps

  return <Popover.Trigger triggerProps={triggerProps}>{children}</Popover.Trigger>
}

function MenuContent({
  children,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  className,
  onKeyDown,
  placement,
  portal,
  ...popoverProps
}: MenuContentProps) {
  const submenu = useContext(MenuSubmenuContext)

  return (
    <Popover.Content
      {...popoverProps}
      fullBleed
      placement={placement ?? (submenu ? 'right-start' : undefined)}
      portal={portal !== undefined ? portal : submenu ? true : undefined}
      className={clsx(submenu ? menuSubmenuClassName : menuClassName, className)}
      data-ui={submenu ? 'MenuSubmenu' : 'Menu'}
      onKeyDown={(e) => {
        if (submenu) {
          e.stopPropagation()
          handleKeyDownFocus(e, '[role="menuitem"]')
          handlePopoverKeyDownClose(e, 'horizontal')
        } else {
          handleKeyDownFocus(e, '[role="menuitem"]', 'vertical')
          handlePopoverKeyDownClose(e)
        }
        onKeyDown?.(e)
      }}
    >
      <Flex
        data-ui="MenuContent"
        role="menu"
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-orientation="vertical"
        flexDirection="column"
        padding={1}
        gap={1}
        tabIndex={-1}
      >
        {children}
      </Flex>
    </Popover.Content>
  )
}

function MenuButton<T extends ElementType = 'button'>({...props}: MenuButtonProps<T>) {
  return (
    <List.ItemButton<T>
      density="loose"
      {...props}
      data-ui="MenuButton"
      role="menuitem"
      tabIndex={-1}
      className={clsx(menuButtonClassName, 'sui-text-body1 sui-weight-medium', props['className'])}
      onClick={(e: MouseEvent<HTMLButtonElement>) => {
        handleItemClick(e)
        props['onClick']?.(e)
      }}
      onPointerEnter={(e: PointerEvent<HTMLButtonElement>) => {
        handleItemPointerEnterCloseActive(e)
        handleItemPointerEnterFocus(e)
        props['onPointerEnter']?.(e)
      }}
    />
  )
}

function MenuSubmenu({children, ...props}: MenuSubmenuProps) {
  return (
    <MenuSubmenuContext.Provider value={true}>
      <Popover {...props}>{children}</Popover>
    </MenuSubmenuContext.Provider>
  )
}

function MenuDivider(props: MenuDividerProps) {
  return <Divider {...props} />
}

/** @beta */
export const Menu = Object.assign(MenuRoot, {
  Trigger: MenuTrigger,
  Content: MenuContent,
  Button: MenuButton,
  Submenu: MenuSubmenu,
  Divider: MenuDivider,
})

export type {
  MenuProps,
  MenuTriggerProps,
  MenuContentProps,
  MenuButtonProps,
  MenuSubmenuProps,
  MenuDividerProps,
}
