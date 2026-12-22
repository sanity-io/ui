import type {AttributeMods} from '../../../types/AttributeMods'

/** @internal */
export const SELECT_MODS: AttributeMods = {
  customValidity: {
    type: 'warn-only',
    warning:
      'Please double check the Select migration below. The customValidity prop is no longer supported. Handle validation externally and pass hasError to toggle the invalid styling.',
  },
  fontSize: {
    type: 'style-mapped',
    style: 'font',
    mapping: {
      0: 'var(--sui-text-body-0)',
      1: 'var(--sui-text-body-1)',
      2: 'var(--sui-text-body-2)',
      3: 'var(--sui-text-body-3)',
      4: 'var(--sui-text-body-4)',
    },
  },
  gap: {
    type: 'remove',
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
  readOnly: {
    type: 'warn-only',
    warning:
      'Please double check the Select migration below. The readOnly prop is no longer valid, as the readonly HTML attribute is invalid on select elements.',
  },
  space: {type: 'remove'},
}
