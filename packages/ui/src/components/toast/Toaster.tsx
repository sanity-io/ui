import clsx from 'clsx'
import {useEffect, useEffectEvent, useRef, useState, type FocusEvent} from 'react'

import {suffixClassName} from '../../utils/suffixClassName'
import {Toast} from './Toast'
import {ToastAnnouncer} from './ToastAnnouncer'
import {ToastContext} from './toastContext'
import type {
  ToastEntry,
  ToastParams,
  ToasterProps,
  ToasterItemProps,
  ToastContextValue,
} from './toaster.props'

const DEFAULT_TOAST_DURATION = 5000
const toasterClassName = suffixClassName('sui-Toaster')

/** @beta */
export function Toaster({children}: ToasterProps) {
  const [toasts, setToasts] = useState<ToastEntry[]>([])
  const containerRef = useRef<HTMLElement>(null)
  const returnFocusRef = useRef<HTMLElement | null>(null)
  const hasToasts = toasts.length > 0

  const [isHovered, setIsHovered] = useState(false)
  const [hasFocus, setHasFocus] = useState(false)
  const paused = isHovered || hasFocus

  // Function returned by useToast to add/update toasts
  const push = (params: ToastParams) => {
    const id = params.id ?? crypto.randomUUID()
    const tone = params.tone ?? 'default'
    const entry: ToastEntry = {
      ...params,
      id,
      tone,
      duration: params.duration || DEFAULT_TOAST_DURATION,
      updatedAt: Date.now(),
    }

    setToasts((prev) => [...prev.filter((toast) => toast.id !== id), entry])

    // Return the id for reference & updates
    return id
  }

  // Record the element with focus before Toaster items are focused
  const handleFocus = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      returnFocusRef.current =
        event.relatedTarget instanceof HTMLElement ? event.relatedTarget : null
    }
    setHasFocus(true)
  }

  // Called when a toast closes
  const restoreFocus = (item: HTMLLIElement) => {
    // Only restore focus when the focused element (close button) is inside
    // the toast that closes (`item`)
    if (!item.contains(document.activeElement)) return

    const target = returnFocusRef.current
    target?.focus()

    // focus() does nothing if the target was removed, hidden, or disabled;
    // if focus did not move (and remains on the Toast item), emit a blur so that hasFocus becomes false
    if (item.contains(document.activeElement) && document.activeElement instanceof HTMLElement) {
      document.activeElement.blur()
    }
  }

  // Restores focus, initiates a toast's closing animation, and unsets hover
  const dismiss = (id: string, item: HTMLLIElement | null) => {
    if (item) restoreFocus(item)
    setToasts((prev) => prev.map((toast) => (toast.id === id ? {...toast, closing: true} : toast)))
    setIsHovered(false)
  }

  // Removes a toast after the exit animation
  const remove = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }

  // Unpause only when focus leaves the Toaster. When focus moves between toasts,
  // relatedTarget (the element that gets focus next) is still inside the <section>.
  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false)
  }

  // Hide and show the Toaster popover based on the presence of Toasts
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const isOpen = container.matches(':popover-open')

    if (hasToasts && !isOpen) container.showPopover()
    if (!hasToasts && isOpen) container.hidePopover()
  }, [hasToasts])

  const toasterClasses = clsx(toasterClassName, 'sui-p4', 'sui-position-fixed', 'sui-width-full')

  return (
    <ToastContext.Provider value={{push}}>
      {children}
      {/* We use a <section> as a landmark for screen readers; the <ol> inside it keeps list semantics, so screen readers announce the toast count */}
      {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- focus events from Toast close buttons bubble up to the <section>, where we handle them */}
      <section
        ref={containerRef}
        aria-label="Notifications"
        popover="manual"
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className={toasterClasses}
        data-ui="Toaster"
        data-paused={paused ? '' : undefined}
      >
        <ol className="sui-display-flex sui-flex-direction-column">
          {toasts.map((entry) => (
            <ToasterItem
              key={entry.id}
              entry={entry}
              onDismiss={dismiss}
              onRemove={remove}
              paused={paused}
            />
          ))}
        </ol>
      </section>
      <ToastAnnouncer toasts={toasts.filter((toast) => !toast.closing)} />
    </ToastContext.Provider>
  )
}

function ToasterItem({entry, onDismiss, onRemove, paused}: ToasterItemProps) {
  const {id, closing, duration, updatedAt, onClose, ...toastProps} = entry
  const timerState = useRef({updatedAt, remaining: duration})
  const itemRef = useRef<HTMLLIElement>(null)

  const close = () => {
    onDismiss(id, itemRef.current)
    onClose?.()
  }

  const onTimeout = useEffectEvent(close)

  useEffect(() => {
    if (timerState.current.updatedAt !== updatedAt) {
      // updatedAt has changed (the toast has been updated);
      // reset the timer to the original duration
      timerState.current = {updatedAt, remaining: duration}
    }

    // Don't start a timer while paused, closing, or if the Toast has an infinite duration
    if (paused || closing || !Number.isFinite(duration)) return

    // Get the starting time for the timer
    const startedAt = Date.now()

    // Start the timer
    const timer = setTimeout(onTimeout, timerState.current.remaining)

    // Cleanup runs on:
    //   - updates to an existing toast
    //   - pause (hover/focus)
    //   - unmount (Toast is dismissed or Toaster unmounts)
    return () => {
      clearTimeout(timer)

      // Subtract the time the timer ran for from the remaining time
      const elapsed = Date.now() - startedAt
      timerState.current.remaining -= elapsed
    }
  }, [paused, closing, duration, updatedAt])

  return (
    <li
      ref={itemRef}
      data-closing={closing ? '' : undefined}
      inert={closing}
      onAnimationEnd={(event) => {
        if (closing && event.animationName === 'sui-toast-collapse') onRemove(id)
      }}
    >
      <Toast {...toastProps} onClose={close} duration={duration} updatedAt={updatedAt} />
    </li>
  )
}

export type {ToastContextValue, ToasterProps, ToastParams}
