import type {AttributeMapping, AttributeMods} from '../../../types/AttributeMods'

/**
 * @internal
 * Props of the v4 `ToastProvider` that v5 `Toaster` does not support: the toast layout
 * is fixed, and the toasts render in the top layer, so `zOffset` is not needed.
 */
export const TOAST_PROVIDER_MODS: AttributeMods = {
  gap: {type: 'remove'},
  padding: {type: 'remove'},
  paddingX: {type: 'remove'},
  paddingY: {type: 'remove'},
  zOffset: {type: 'remove'},
}

/**
 * @internal
 * The v4 `status` value of a toast, mapped to the v5 `tone` value.
 */
export const TOAST_STATUS_TO_TONE: AttributeMapping = {
  error: 'critical',
  warning: 'caution',
  success: 'positive',
  info: 'neutral',
}

/** @internal */
export const TOAST_WARNINGS = {
  provider: 'Please double check the ToastProvider migration below',
  toastElement:
    'Toast is not exported in v5. Show toasts with useToast().push() inside a <Toaster> instead.',
  toastPropsType: 'ToastProps is not exported in v5. Use ToastParams for push() arguments.',
  pushArgument:
    'The push() argument below could not be checked automatically. v5 renames `status` to `tone` (error → critical, warning → caution, success → positive, info → neutral), and `title` and `description` must be strings.',
  pushSpread:
    'The push() argument below uses a spread. v5 renames `status` to `tone` (error → critical, warning → caution, success → positive, info → neutral), and `title` and `description` must be strings.',
  status:
    'The toast `status` below was renamed to `tone`, but its value could not be mapped. Map error → critical, warning → caution, success → positive, info → neutral.',
  title: 'The toast `title` below must be a string in v5.',
  description: 'The toast `description` below must be a string in v5.',
  missingTitle: 'The toast below has no `title`. v5 requires a string `title`.',
  instantDismiss:
    'The toast below uses `duration: 0.01` to close a toast at once. v5 has no programmatic dismiss.',
  version: 'useToast().version does not exist in v5.',
} as const
