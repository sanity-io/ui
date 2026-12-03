import type {AttributeMods} from '../../../types/AttributeMods'

/** @internal */
export const BADGE_MODS: AttributeMods = {
  fontSize: {
    type: 'warn-only',
    warning:
      'Please double check the Badge migration below. The fontSize prop is no longer supported. Badge renders its text prop at size 1.',
  },
  mode: {type: 'remove'},
  paddingX: {
    type: 'style-mapped',
    style: 'paddingInline',
    mapping: {
      0: 'var(--sui-space-0)',
      1: 'var(--sui-space-1)',
      2: 'var(--sui-space-2)',
      3: 'var(--sui-space-3)',
      4: 'var(--sui-space-4)',
      5: 'var(--sui-space-5)',
      6: 'var(--sui-space-6)',
      7: 'var(--sui-space-7)',
      8: 'var(--sui-space-8)',
      9: 'var(--sui-space-9)',
    },
  },
  paddingY: {
    type: 'style-mapped',
    style: 'paddingBlock',
    mapping: {
      0: 'var(--sui-space-0)',
      1: 'var(--sui-space-1)',
      2: 'var(--sui-space-2)',
      3: 'var(--sui-space-3)',
      4: 'var(--sui-space-4)',
      5: 'var(--sui-space-5)',
      6: 'var(--sui-space-6)',
      7: 'var(--sui-space-7)',
      8: 'var(--sui-space-8)',
      9: 'var(--sui-space-9)',
    },
  },
  padding: {
    type: 'style-mapped',
    style: 'padding',
    mapping: {
      0: 'var(--sui-space-0)',
      1: 'var(--sui-space-1)',
      2: 'var(--sui-space-2)',
      3: 'var(--sui-space-3)',
      4: 'var(--sui-space-4)',
      5: 'var(--sui-space-5)',
      6: 'var(--sui-space-6)',
      7: 'var(--sui-space-7)',
      8: 'var(--sui-space-8)',
      9: 'var(--sui-space-9)',
    },
  },
  radius: {
    type: 'style-mapped',
    style: 'borderRadius',
    mapping: {
      0: 'var(--sui-radius-0)',
      1: 'var(--sui-radius-1)',
      2: 'var(--sui-radius-2)',
      3: 'var(--sui-radius-3)',
      4: 'var(--sui-radius-4)',
      5: 'var(--sui-radius-5)',
      6: 'var(--sui-radius-6)',
      full: 'var(--sui-radius-round)',
    },
  },
  tone: {
    type: 'mapped-only',
    mapping: {
      default: 'neutral',
      neutral: 'neutral',
      suggest: 'suggest',
      positive: 'positive',
      caution: 'caution',
      critical: 'critical',
    },
  },
}
