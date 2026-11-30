import type {Meta, StoryObj} from '@storybook/react-vite'
import {expect, screen, userEvent, waitFor} from 'storybook/test'

import {Box} from '../../../../packages/ui/src/components/box/Box'
import {Button} from '../../../../packages/ui/src/components/button/Button'
import {Flex} from '../../../../packages/ui/src/components/flex/Flex'
import {Grid} from '../../../../packages/ui/src/components/grid/Grid'
import {Popover} from '../../../../packages/ui/src/components/popover/Popover'
import {PopoverWithContext} from '../../../../packages/ui/src/components/popover/PopoverWithContext'
import {Text} from '../../../../packages/ui/src/components/text/Text'
import {Tooltip} from '../../../../packages/ui/src/components/tooltip/Tooltip'
import {PLACEMENT} from '../../../../packages/ui/src/types/Placement'

const PerformancePopoverWithContext = () => {
  return (
    <PopoverWithContext>
      <PopoverWithContext.Trigger>
        <button>Open Popover</button>
      </PopoverWithContext.Trigger>
      <PopoverWithContext.Content>Popover content</PopoverWithContext.Content>
    </PopoverWithContext>
  )
}

const PerformancePopover = () => {
  return (
    <Popover content="Popover content">
      <button>Open Popover</button>
    </Popover>
  )
}

const meta: Meta<typeof PopoverWithContext> = {
  title: 'Components/PopoverWithContext',
  component: PopoverWithContext,
  tags: ['autodocs'],
  parameters: {
    a11y: {
      context: '[data-ui="Popover"]',
    },
    performance: {
      component: PerformancePopoverWithContext,
      compareComponent: PerformancePopover,
    },
  },
}

export default meta
type Story = StoryObj<typeof PopoverWithContext>

export const Default: Story = {
  render: (props) => {
    return (
      <PopoverWithContext {...props}>
        <PopoverWithContext.Trigger>
          <Button text="Open Popover" />
        </PopoverWithContext.Trigger>

        <PopoverWithContext.Content>
          <Text>Popover Content</Text>
        </PopoverWithContext.Content>
      </PopoverWithContext>
    )
  },
  play: async ({canvas}) => {
    const trigger = await canvas.findByRole('button', {name: 'Open Popover'})

    await userEvent.click(trigger)

    await waitFor(
      async () => {
        await expect(await canvas.findByText('Popover Content')).toBeVisible()
      },
      {timeout: 500},
    )

    await userEvent.click(trigger)
    trigger.blur()
  },
}

export const FullBleed: Story = {
  render: (props) => {
    return (
      <PopoverWithContext {...props}>
        <PopoverWithContext.Trigger>
          <Button text="Open Popover" />
        </PopoverWithContext.Trigger>

        <PopoverWithContext.Content fullBleed>
          <Box padding={1}>
            <Text size={1} trim>
              Popover Content
            </Text>
          </Box>
        </PopoverWithContext.Content>
      </PopoverWithContext>
    )
  },
  play: async ({canvas}) => {
    const trigger = await canvas.findByRole('button', {name: 'Open Popover'})

    await userEvent.click(trigger)

    await waitFor(
      async () => {
        await expect(
          (await canvas.findByText('Popover Content')).parentElement?.parentElement?.classList,
        ).toContain('sui-p0')
      },
      {timeout: 500},
    )

    await userEvent.click(trigger)
    trigger.blur()
  },
}

export const Placements: Story = {
  render: (props) => {
    return (
      <Grid gridTemplateColumns="repeat(3, 1fr)" gap={3} paddingX={3} paddingY={4}>
        {PLACEMENT.map((placement) => (
          <div key={placement}>
            {/* The overflow: hidden prevents an axe scrollable-region-focusable false positive */}
            <PopoverWithContext>
              <PopoverWithContext.Trigger>
                <Button
                  text={`${placement[0].toUpperCase() + placement.slice(1)} Popover`}
                  density="loose"
                  fullWidth
                />
              </PopoverWithContext.Trigger>

              <PopoverWithContext.Content placement={placement} style={{overflow: 'hidden'}}>
                {`${placement[0].toUpperCase() + placement.slice(1)} Popover Content`}
              </PopoverWithContext.Content>
            </PopoverWithContext>
          </div>
        ))}
      </Grid>
    )
  },
  play: async ({canvas}) => {
    const trigger = await canvas.findByRole('button', {name: 'Top-end Popover'})

    await userEvent.click(trigger)

    await waitFor(
      async () => {
        await expect(await canvas.findByText('Top-end Popover Content')).toBeVisible()
      },
      {timeout: 750},
    )

    trigger.blur()
  },
}

export const WithPortal: Story = {
  render: (props) => (
    <PopoverWithContext {...props}>
      <PopoverWithContext.Trigger>
        <Button text="Open Popover" />
      </PopoverWithContext.Trigger>
      <PopoverWithContext.Content portal>
        <Text>Popover Content</Text>
      </PopoverWithContext.Content>
    </PopoverWithContext>
  ),
  play: async ({canvas}) => {
    const trigger = await canvas.findByRole('button', {name: 'Open Popover'})

    await userEvent.click(trigger)

    await waitFor(
      async () => {
        await expect(await screen.findByText('Popover Content')).toBeVisible()
      },
      {timeout: 500},
    )

    await userEvent.click(trigger)
    trigger.blur()
  },
}

export const WithTooltip: Story = {
  render: (props) => (
    <PopoverWithContext {...props} anchorName="popover-tooltip-context">
      <PopoverWithContext.Trigger>
        <Tooltip anchorName="popover-tooltip-context" content="Tooltip Content">
          <Button text="Open Tooltip or Popover" />
        </Tooltip>
      </PopoverWithContext.Trigger>
      <PopoverWithContext.Content>
        <Text>Popover Content</Text>
      </PopoverWithContext.Content>
    </PopoverWithContext>
  ),
  play: async ({canvas}) => {
    const trigger = await canvas.findByRole('button', {name: 'Open Tooltip or Popover'})
    await userEvent.tab()
    const tooltip = await canvas.findByText('Tooltip Content')
    await waitFor(async () => await expect(tooltip).toBeVisible(), {timeout: 750})
    await userEvent.click(trigger)
    const popover = await canvas.findByText('Popover Content')
    await waitFor(async () => await expect(tooltip).not.toBeVisible(), {timeout: 250})
    await waitFor(async () => await expect(popover).toBeVisible(), {timeout: 500})
    await userEvent.click(trigger)
    trigger.blur()
  },
}

export const WithCustomContent: Story = {
  render: (props) => {
    return (
      <PopoverWithContext {...props}>
        <PopoverWithContext.Trigger>
          <Button text="Open Popover" />
        </PopoverWithContext.Trigger>

        <PopoverWithContext.Content placement="bottom-start">
          <Flex flexDirection="column" gap={2} minWidth="150px">
            <Text trim size={1}>
              Title
            </Text>
            <Text trim muted size={0}>
              Subtitle
            </Text>
          </Flex>
        </PopoverWithContext.Content>
      </PopoverWithContext>
    )
  },
  play: async ({canvas}) => {
    const trigger = await canvas.findByRole('button', {name: 'Open Popover'})
    await userEvent.click(trigger)
    const title = await canvas.findByText('Title')
    const subtitle = await canvas.findByText('Subtitle')

    await waitFor(
      async () => {
        await expect(title).toBeVisible()
        await expect(subtitle).toBeVisible()
      },
      {timeout: 750},
    )

    trigger.blur()
  },
}
