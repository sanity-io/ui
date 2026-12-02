import type {ComponentProps, ElementType} from 'react'

import type {DividerProps} from '../divider/divider.props'
import type {ListItemButtonProps} from '../list/list.props'
import type {PopoverContentProps, PopoverProps, PopoverTriggerProps} from '../popover/popover.props'

/** @beta */
export interface MenuProps extends PopoverProps {}

/** @beta */
export type MenuTriggerProps = PopoverTriggerProps

/** @beta */
export type MenuContentProps = Omit<ComponentProps<'div'>, 'role'> &
  Pick<PopoverContentProps, 'portal' | 'placement' | 'className' | 'onKeyDown'> &
  (
    | {'aria-labelledby': string; 'aria-label'?: never}
    | {'aria-label': string; 'aria-labelledby'?: never}
  )

/** @beta */
export type MenuButtonProps<T extends ElementType = 'button'> = ListItemButtonProps<T>

/** @beta */
export interface MenuSubmenuProps extends MenuProps {}

/** @beta */
export type MenuDividerProps = Omit<DividerProps, 'margin'>
