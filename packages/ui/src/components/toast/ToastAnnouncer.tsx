import type {ToastTone} from '../../types/Toast'
import {VisuallyHidden} from '../visually-hidden/VisuallyHidden'
import type {ToastEntry} from './toaster.props'

function isPoliteTone(tone: ToastTone): boolean {
  // Default, neutral, and positive tones are interpreted as role='status' (or 'polite');
  // caution and critical tones are intereted as role='alert' and are announced immediately.
  return tone === 'default' || tone === 'neutral' || tone === 'positive'
}

function getAnnouncementText({title, description}: ToastEntry): string {
  // Ensure there’s a full stop between title and description so that
  // screenreaders don’t announce it as one unbroken sentence.
  return description ? `${title}. ${description}` : title
}

/** @internal */
export function ToastAnnouncer({toasts}: {toasts: ToastEntry[]}) {
  const polite = toasts.filter((toast) => isPoliteTone(toast.tone))
  const urgent = toasts.filter((toast) => !isPoliteTone(toast.tone))

  return (
    <>
      <VisuallyHidden role="status" aria-atomic="false" aria-relevant="additions">
        {polite.map((toast) => (
          <span key={`${toast.id}-${toast.updatedAt}`}>{getAnnouncementText(toast)}</span>
        ))}
      </VisuallyHidden>
      <VisuallyHidden role="alert" aria-atomic="false" aria-relevant="additions">
        {urgent.map((toast) => (
          <span key={`${toast.id}-${toast.updatedAt}`}>{getAnnouncementText(toast)}</span>
        ))}
      </VisuallyHidden>
    </>
  )
}
