import type {ToneWithDefault} from './Tone'

export const TOAST_TONE = [
  'default',
  'neutral',
  'positive',
  'caution',
  'critical',
] as const satisfies ToneWithDefault[]
/** @beta */
export type ToastTone = (typeof TOAST_TONE)[number]
