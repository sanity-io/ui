import type {ElementType} from 'react'

import type {ListItemButtonProps} from '../list/list.props'
import type {
  PopoverContentProps,
  PopoverProps,
  PopoverTriggerProps,
} from '../popover/popover-with-context.props'

/** @beta */
export interface MenuPopoverWithContextProps extends PopoverProps {}

/** @beta */
export type MenuPopoverWithContextTriggerProps = PopoverTriggerProps

/** @beta */
export type MenuPopoverWithContextContentProps = Omit<React.ComponentProps<'div'>, 'role'> &
  Pick<PopoverContentProps, 'portal' | 'placement' | 'className' | 'onKeyDown'> &
  (
    | {'aria-labelledby': string; 'aria-label'?: never}
    | {'aria-label': string; 'aria-labelledby'?: never}
  )

/** @beta */
export type MenuPopoverWithContextButtonProps<T extends ElementType = 'button'> =
  ListItemButtonProps<T>

/** @beta */
export interface MenuPopoverWithContextSubmenuProps extends MenuPopoverWithContextProps {
  className?: string
  onKeyDown?: PopoverContentProps['onKeyDown']
  placement?: PopoverContentProps['placement']
}
