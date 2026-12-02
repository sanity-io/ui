import {ChevronRightIcon} from '@sanity/icons/ChevronRight'
import clsx from 'clsx'
import {
  Children,
  cloneElement,
  createContext,
  useContext,
  type ElementType,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactElement,
} from 'react'

import {handleKeyDownFocus} from '../../utils/handleKeyDownFocus'
import {mergeTriggerProps} from '../../utils/mergeTriggerProps'
import {suffixClassName} from '../../utils/suffixClassName'
import {Divider} from '../divider/Divider'
import {Flex} from '../flex/Flex'
import {Icon} from '../icon/Icon'
import {List} from '../list/List'
import {PopoverWithContext} from '../popover/PopoverWithContext'
import {
  type MenuButtonProps,
  type MenuContentProps,
  type MenuProps,
  type MenuSubmenuProps,
  type MenuTriggerProps,
} from './menu-popover-with-context.props'
import type {MenuDividerProps} from './menu.props'
import {
  handleItemPointerEnterCloseActive,
  handleItemPointerEnterFocus,
  handlePopoverKeyDownClose,
  handleTriggerClick,
  handleTriggerKeyDownOpen,
  handleTriggerPointerEnterOpen,
} from './menuPopoverBehavior'

const rootMenuTriggerProps = {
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

const MenuSubmenuContext = createContext(false)

const menuClassName = suffixClassName('sui-Menu')
const menuButtonClassName = suffixClassName('sui-MenuButton')
const menuSubmenuClassName = suffixClassName('sui-MenuSubmenu')

function MenuRoot({children, ...props}: MenuProps) {
  return <PopoverWithContext {...props}>{children}</PopoverWithContext>
}

function MenuTrigger({children}: MenuTriggerProps) {
  const submenu = useContext(MenuSubmenuContext)
  const child = Children.only(children) as ReactElement<Record<string, unknown>>
  const menuTriggerProps = submenu ? submenuMenuTriggerProps : rootMenuTriggerProps

  return (
    <PopoverWithContext.Trigger>
      {cloneElement(child, mergeTriggerProps(child.props, undefined, menuTriggerProps))}
    </PopoverWithContext.Trigger>
  )
}

function MenuContent({
  children,
  portal,
  placement,
  className,
  onKeyDown,
  ...props
}: MenuContentProps) {
  const submenu = useContext(MenuSubmenuContext)

  return (
    <PopoverWithContext.Content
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
        aria-orientation="vertical"
        flexDirection="column"
        padding={1}
        gap={1}
        tabIndex={-1}
        {...props}
      >
        {children}
      </Flex>
    </PopoverWithContext.Content>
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
      <PopoverWithContext {...props}>{children}</PopoverWithContext>
    </MenuSubmenuContext.Provider>
  )
}

function MenuDivider(props: MenuDividerProps) {
  return <Divider {...props} />
}

/** @beta */
export const MenuPopoverWithContext = Object.assign(MenuRoot, {
  Trigger: MenuTrigger,
  Content: MenuContent,
  Button: MenuButton,
  Submenu: MenuSubmenu,
  Divider: MenuDivider,
})

export type {
  MenuProps as MenuPopoverWithContextProps,
  MenuTriggerProps as MenuPopoverWithContextTriggerProps,
  MenuContentProps as MenuPopoverWithContextContentProps,
  MenuButtonProps as MenuPopoverWithContextButtonProps,
  MenuSubmenuProps as MenuPopoverWithContextSubmenuProps,
}
