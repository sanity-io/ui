import CloseIcon from '@sanity/icons/Close'
import clsx from 'clsx'
import {isValidElement, type CSSProperties} from 'react'

import {getProps} from '../../utils/getProps'
import {suffixClassName} from '../../utils/suffixClassName'
import {Flex} from '../flex/Flex'
import {HStack} from '../h-stack/HStack'
import {IconButton} from '../icon-button/IconButton'
import {Icon} from '../icon/Icon'
import {Text} from '../text/Text'
import {type ToastProps, toastProps, type ToastOwnProps} from './toast.props'

const toastClassName = suffixClassName('sui-Toast')
const progressClassName = suffixClassName('sui-Toast-Progress')

/** @internal */
export function Toast({
  tone = 'default',
  title,
  description,
  closable = true,
  onClose,
  duration,
  updatedAt,
  ...props
}: ToastProps) {
  const {className, style, icon: IconProp, ...rest} = getProps({tone, ...props}, toastProps)

  const toastClasses = clsx(
    'sui-display-flex',
    'sui-flex-direction-column',
    'sui-gap3',
    'sui-radius3',
    'sui-shadow2',
    'sui-position-relative',
    toastClassName,
    className,
  )

  const contentTone = tone === 'default' ? undefined : tone

  // This is the presentational component for Toasts; timers and state are handled in ToasterItem, rendered by Toaster. Screen reader announcements handled in ToastAnnouncer, also rendered by Toaster.
  return (
    <div {...rest} className={toastClasses} style={style} data-ui="Toast">
      <Flex gap={3} alignItems="flex-start" justifyContent="space-between">
        <Flex flexDirection="column" padding={3} gap={3}>
          <HStack gap={2}>
            {IconProp &&
              (isValidElement(IconProp) ? (
                IconProp
              ) : (
                <Icon icon={IconProp} marginX={-1} marginY={-2} size={1} tone={contentTone} />
              ))}
            <Text trim size={1} weight="medium" tone={contentTone}>
              {title}
            </Text>
          </HStack>
          {description && (
            <Text trim size={1} tone={contentTone}>
              {description}
            </Text>
          )}
        </Flex>
        {closable && (
          <Flex padding={1} flexShrink={0} alignItems="center">
            <IconButton
              level="tertiary"
              icon={CloseIcon}
              aria-label={`Dismiss: ${title}`}
              onClick={onClose}
            />
          </Flex>
        )}
      </Flex>
      {duration !== undefined && Number.isFinite(duration) && (
        <div
          key={updatedAt}
          className={clsx(progressClassName, 'sui-position-absolute')}
          style={{'--sui-toast-duration': `${duration}ms`} as CSSProperties}
          data-ui="Toast-Progress"
          aria-hidden
        />
      )}
    </div>
  )
}

export type {ToastProps, ToastOwnProps}
