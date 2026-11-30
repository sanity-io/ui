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
import type {PopoverContentProps} from '../popover/popover-with-context.props'
import {PopoverWithContext} from '../popover/PopoverWithContext'
import {
  type MenuPopoverWithContextButtonProps,
  type MenuPopoverWithContextContentProps,
  type MenuPopoverWithContextProps,
  type MenuPopoverWithContextSubmenuProps,
  type MenuPopoverWithContextTriggerProps,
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

type MenuPopoverWithContextSubmenuContextValue = {
  className?: string
  onKeyDown?: PopoverContentProps['onKeyDown']
  placement: NonNullable<PopoverContentProps['placement']>
  triggerProps: typeof submenuMenuTriggerProps
}

const MenuPopoverWithContextSubmenuContext =
  createContext<MenuPopoverWithContextSubmenuContextValue | null>(null)

const menuClassName = suffixClassName('sui-Menu')
const menuButtonClassName = suffixClassName('sui-MenuButton')
const menuSubmenuClassName = suffixClassName('sui-MenuSubmenu')

function MenuPopoverWithContextRoot({children, ...props}: MenuPopoverWithContextProps) {
  return <PopoverWithContext {...props}>{children}</PopoverWithContext>
}

function MenuPopoverWithContextTrigger({children, ...props}: MenuPopoverWithContextTriggerProps) {
  const submenu = useContext(MenuPopoverWithContextSubmenuContext)

  return (
    <PopoverWithContext.Trigger
      {...props}
      triggerProps={submenu?.triggerProps ?? rootMenuTriggerProps}
    >
      {children}
    </PopoverWithContext.Trigger>
  )
}

function MenuPopoverWithContextContent({
  children,
  portal,
  placement,
  className,
  onKeyDown,
  ...props
}: MenuPopoverWithContextContentProps) {
  const submenu = useContext(MenuPopoverWithContextSubmenuContext)

  return (
    <PopoverWithContext.Content
      fullBleed
      placement={placement ?? submenu?.placement}
      portal={portal !== undefined ? portal : submenu ? true : undefined}
      className={clsx(
        submenu ? menuSubmenuClassName : menuClassName,
        submenu?.className,
        className,
      )}
      data-ui={submenu ? 'MenuSubmenu' : 'Menu'}
      onKeyDown={(e) => {
        if (submenu) {
          e.stopPropagation()
          handleKeyDownFocus(e, '[role="menuitem"]')
          handlePopoverKeyDownClose(e, 'horizontal')
          submenu.onKeyDown?.(e)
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

function MenuPopoverWithContextButton<T extends ElementType = 'button'>({
  ...props
}: MenuPopoverWithContextButtonProps<T>) {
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

function MenuPopoverWithContextSubmenu({
  className,
  onKeyDown,
  children,
  placement = 'right-start',
  ...props
}: MenuPopoverWithContextSubmenuProps) {
  return (
    <MenuPopoverWithContextSubmenuContext.Provider
      value={{placement, className, onKeyDown, triggerProps: submenuMenuTriggerProps}}
    >
      <PopoverWithContext {...props}>{children}</PopoverWithContext>
    </MenuPopoverWithContextSubmenuContext.Provider>
  )
}

function MenuPopoverWithContextDivider(props: MenuDividerProps) {
  return <Divider {...props} />
}

/** @beta */
export const MenuPopoverWithContext = Object.assign(MenuPopoverWithContextRoot, {
  Trigger: MenuPopoverWithContextTrigger,
  Content: MenuPopoverWithContextContent,
  Button: MenuPopoverWithContextButton,
  Submenu: MenuPopoverWithContextSubmenu,
  Divider: MenuPopoverWithContextDivider,
})

export type {
  MenuPopoverWithContextProps,
  MenuPopoverWithContextTriggerProps,
  MenuPopoverWithContextContentProps,
  MenuPopoverWithContextButtonProps,
  MenuPopoverWithContextSubmenuProps,
}
