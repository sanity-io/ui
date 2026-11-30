import {ChevronRightIcon} from '@sanity/icons/ChevronRight'
import clsx from 'clsx'
import {type ElementType, type KeyboardEvent, type MouseEvent, type PointerEvent} from 'react'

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
} from './menu.props'
import {
  handleItemPointerEnterCloseActive,
  handleItemPointerEnterFocus,
  handlePopoverKeyDownClose,
  handleTriggerClick,
  handleTriggerKeyDownOpen,
  handleTriggerPointerEnterOpen,
} from './menuPopoverBehavior'

const menuClassName = suffixClassName('sui-Menu')
const menuButtonClassName = suffixClassName('sui-MenuButton')
const menuSubmenuClassName = suffixClassName('sui-MenuSubmenu')

function MenuRoot({menu, children, className, onKeyDown, ...props}: MenuProps) {
  return (
    <Popover
      className={clsx(menuClassName, className)}
      data-ui="Menu"
      content={menu}
      fullBleed
      triggerProps={{
        'aria-haspopup': 'menu',
        'onClick': handleTriggerClick,
        'onKeyDown': handleTriggerKeyDownOpen,
      }}
      onKeyDown={(e) => {
        handleKeyDownFocus(e, '[role="menuitem"]', 'vertical')
        handlePopoverKeyDownClose(e)
        onKeyDown?.(e)
      }}
      {...props}
    >
      {children}
    </Popover>
  )
}

function MenuContent(props: MenuContentProps) {
  return (
    <Flex
      data-ui="MenuContent"
      role="menu"
      aria-orientation="vertical"
      flexDirection="column"
      padding={1}
      gap={1}
      tabIndex={-1}
      {...props}
    />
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

function MenuSubmenu({
  menu,
  children,
  className,
  placement = 'right-start',
  onKeyDown,
  ...props
}: MenuSubmenuProps) {
  return (
    <Popover
      className={clsx(menuSubmenuClassName, className)}
      data-ui="MenuSubmenu"
      content={menu}
      portal
      fullBleed
      placement={placement}
      triggerProps={{
        'popoverTargetAction': 'show',
        'aria-haspopup': 'menu',
        'onPointerEnter': handleTriggerPointerEnterOpen,
        'onKeyDown': (e: KeyboardEvent<HTMLButtonElement>) => {
          handleTriggerKeyDownOpen(e, 'horizontal')
        },
        'onClick': (e: MouseEvent<HTMLButtonElement>) => handleTriggerClick(e, true),
        'end': <Icon icon={ChevronRightIcon} size={1} trim />,
      }}
      onKeyDown={(e) => {
        e.stopPropagation()
        handleKeyDownFocus(e, '[role="menuitem"]')
        handlePopoverKeyDownClose(e, 'horizontal')
        onKeyDown?.(e)
      }}
      {...props}
    >
      {children}
    </Popover>
  )
}

function MenuDivider(props: MenuDividerProps) {
  return <Divider {...props} />
}

/** @beta */
export const Menu = Object.assign(MenuRoot, {
  Content: MenuContent,
  Button: MenuButton,
  Submenu: MenuSubmenu,
  Divider: MenuDivider,
})

export type {MenuProps, MenuContentProps, MenuButtonProps, MenuSubmenuProps, MenuDividerProps}
