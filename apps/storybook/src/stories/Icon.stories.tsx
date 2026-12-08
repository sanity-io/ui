import {AddIcon} from '@sanity/icons/Add'
import {CheckmarkIcon} from '@sanity/icons/Checkmark'
import {CloseIcon} from '@sanity/icons/Close'
import {EditIcon} from '@sanity/icons/Edit'
import {SearchIcon} from '@sanity/icons/Search'
import {WarningOutlineIcon} from '@sanity/icons/WarningOutline'
import type {Meta, StoryObj} from '@storybook/react-vite'
import {expect} from 'storybook/test'

import {Flex} from '../../../../packages/ui/src/components/flex/Flex'
import {Icon} from '../../../../packages/ui/src/components/icon/Icon'
import {iconProps} from '../../../../packages/ui/src/components/icon/icon.props'
import {Text} from '../../../../packages/ui/src/components/text/Text'
import {ICON_SIZE} from '../../../../packages/ui/src/types/Icon'
import {TONE} from '../../../../packages/ui/src/types/Tone'
import {getArgTypes} from '../utils/getArgTypes'

const ICON_OPTIONS = {
  AddIcon,
  CheckmarkIcon,
  CloseIcon,
  EditIcon,
  SearchIcon,
  WarningOutlineIcon,
}

const argTypes = {
  ...getArgTypes(iconProps),
  icon: {
    options: Object.keys(ICON_OPTIONS),
    control: {type: 'select'} as const,
    mapping: ICON_OPTIONS,
  },
}

const meta: Meta<typeof Icon> = {
  title: 'Typography/Icon',
  component: Icon,
  argTypes,
  args: {
    icon: AddIcon,
  },
  tags: ['autodocs'],
  parameters: {
    a11y: {
      context: '[data-ui="Icon"]',
    },
    performance: {
      component: Icon,
    },
  },
}

export default meta
type Story = StoryObj<typeof Icon>

export const Default: Story = {
  render: (props) => <Icon {...props} aria-label="Icon" />,
  play: async ({canvas}) => {
    await expect((await canvas.findByLabelText('Icon')).dataset.ui).toBe('Icon')
  },
}

export const Sizes: Story = {
  render: (props) => {
    return (
      <>
        {ICON_SIZE.map((size) => (
          <Flex key={size} alignItems="center">
            <Icon {...props} size={size} aria-label={`Icon Size ${size}`} />
            <Text size={size}>({['17px', '21px', '25px', '29px', '33px'][size]})</Text>
          </Flex>
        ))}
      </>
    )
  },
  play: async ({canvas}) => {
    await expect((await canvas.findByLabelText('Icon Size 3')).classList).toContain(
      'sui-icon-body3',
    )
  },
}

export const Tones: Story = {
  render: (props) => {
    return (
      <Flex alignItems="center" gap={4}>
        {TONE.map((tone) => (
          <Icon
            {...props}
            key={tone}
            tone={tone}
            aria-label={`Icon Tone ${tone[0].toUpperCase() + tone.slice(1)}`}
          />
        ))}
      </Flex>
    )
  },
  play: async ({canvas}) => {
    await expect((await canvas.findByLabelText('Icon Tone Positive')).classList).toContain(
      'sui-tone-positive',
    )
  },
}

export const Trim: Story = {
  render: (props) => {
    return (
      <>
        <Flex flexDirection="column" alignItems="flex-start" gap={2}>
          {ICON_SIZE.map((size) => (
            <Flex
              key={size}
              gap={2}
              alignItems="center"
              style={{border: '10px solid var(--sui-gray-100)'}}
            >
              <Icon {...props} size={size} trim aria-label={`Icon Size ${size} Trim`} />
              <Text size={size} trim>
                Inline text trim
              </Text>
            </Flex>
          ))}
        </Flex>
      </>
    )
  },
  play: async ({canvas}) => {
    await expect((await canvas.findByLabelText('Icon Size 3 Trim')).classList).toContain(
      'sui-icon-trim',
    )
  },
}

export const TrimMarginElement: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => {
    return (
      <>
        <Flex flexDirection="column" alignItems="flex-start" gap={2}>
          <Flex gap={2} alignItems="center" style={{border: '10px solid var(--sui-gray-100)'}}>
            <Icon
              icon={<AddIcon className="sui-tone-positive" />}
              size={2}
              trim
              margin={2}
              aria-label="Element Icon with Trim and Margin"
            />
          </Flex>
        </Flex>
      </>
    )
  },
  play: async ({canvas}) => {
    const icon = await canvas.findByLabelText('Element Icon with Trim and Margin')
    await expect(icon.classList).toContain('sui-icon-trim')
    await expect(icon.classList).toContain('sui-tone-positive')
    await expect(icon.parentElement?.dataset.ui).toBe('Icon')
    await expect(icon.parentElement?.classList).toContain('sui-m2')
  },
}

export const WithoutLabel: Story = {
  render: (props) => <Icon {...props} data-testid="without-label" />,
  play: async ({canvas}) => {
    await expect((await canvas.findByTestId('without-label')).getAttribute('aria-hidden')).toBe(
      'true',
    )
  },
}

export const WithElement: Story = {
  argTypes: {
    icon: {control: false},
  },
  render: (props) => <Icon {...props} icon={<AddIcon data-type="Element" />} aria-label="Icon" />,
  play: async ({canvas}) => {
    await expect((await canvas.findByLabelText('Icon')).dataset.type).toBe('Element')
  },
}
