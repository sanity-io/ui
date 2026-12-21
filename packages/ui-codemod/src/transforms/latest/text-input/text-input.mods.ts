import type {AttributeMods} from '../../../types/AttributeMods'

/** @internal */
export const TEXT_INPUT_MODS: AttributeMods = {
  __unstable_disableFocusRing: {
    type: 'warn-only',
    warning:
      'Please double check the TextInput migration below. The __unstable_disableFocusRing prop is no longer supported.',
  },
  border: {
    type: 'style-mapped',
    style: 'border',
    mapping: {
      false: 'none',
    },
  },
  clearButton: {
    type: 'warn-only',
    warning:
      'Please double check the TextInput migration below. The clearButton prop is no longer supported.',
  },
  customValidity: {
    type: 'warn-only',
    warning:
      'Please double check the TextInput migration below. The customValidity prop is no longer supported. Handle validation externally and pass hasError to toggle the invalid styling.',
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
  icon: {
    type: 'warn-only',
    warning:
      'Please double check the TextInput migration below. The icon prop is no longer supported.',
  },
  iconRight: {
    type: 'warn-only',
    warning:
      'Please double check the TextInput migration below. The iconRight prop is no longer supported.',
  },
  onClear: {
    type: 'warn-only',
    warning:
      'Please double check the TextInput migration below. The onClear prop is no longer supported.',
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
  prefix: {
    type: 'warn-only',
    warning:
      'Please double check the TextInput migration below. The prefix prop is no longer supported.',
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
  space: {type: 'remove'},
  suffix: {
    type: 'warn-only',
    warning:
      'Please double check the TextInput migration below. The suffix prop is no longer supported.',
  },
  weight: {
    type: 'style-mapped',
    style: 'fontWeight',
    mapping: {
      regular: 'var(--sui-weight-regular)',
      medium: 'var(--sui-weight-medium)',
      semibold: 'var(--sui-weight-semibold)',
      bold: 'var(--sui-weight-bold)',
    },
  },
}
