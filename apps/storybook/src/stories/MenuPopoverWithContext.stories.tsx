import type {Meta, StoryObj} from '@storybook/react-vite'

import {Button} from '../../../../packages/ui/src/components/button/Button'
import {Menu} from '../../../../packages/ui/src/components/menu/Menu'
import {MenuPopoverWithContext} from '../../../../packages/ui/src/components/menu/MenuPopoverWithContext'

const PerformanceMenuPopoverWithContext = () => {
  return (
    <MenuPopoverWithContext>
      <MenuPopoverWithContext.Trigger>
        <button>Open Menu</button>
      </MenuPopoverWithContext.Trigger>
      <MenuPopoverWithContext.Content aria-label="Menu">
        <MenuPopoverWithContext.Button text="Menu Item 1" />
      </MenuPopoverWithContext.Content>
    </MenuPopoverWithContext>
  )
}

const PerformanceMenu = () => {
  return (
    <Menu
      menu={
        <Menu.Content aria-label="Menu">
          <Menu.Button text="Menu Item 1" />
        </Menu.Content>
      }
    >
      <button>Open Menu</button>
    </Menu>
  )
}

const meta: Meta<typeof MenuPopoverWithContext> = {
  title: 'Components/MenuPopoverWithContext',
  args: {},
  component: MenuPopoverWithContext,
  tags: ['autodocs'],
  parameters: {
    a11y: {
      context: '[data-ui="Menu"]',
    },
    performance: {
      component: PerformanceMenuPopoverWithContext,
      compareComponent: PerformanceMenu,
    },
  },
}

export default meta
type Story = StoryObj<typeof MenuPopoverWithContext>

export const Default: Story = {
  render: (props) => {
    return (
      <MenuPopoverWithContext {...props}>
        <MenuPopoverWithContext.Trigger>
          <Button text="Open Menu" level="tertiary" />
        </MenuPopoverWithContext.Trigger>

        <MenuPopoverWithContext.Content aria-label="Menu">
          {Array.from({length: 5}, (_value, i) => (
            <MenuPopoverWithContext.Button key={i} text={`Menu Item ${i + 1}`} />
          ))}
        </MenuPopoverWithContext.Content>
      </MenuPopoverWithContext>
    )
  },
  play: async ({step}) => {
    await step(
      'Interaction tests for Menu live under Components/Menu. This story is for API and performance comparison.',
      async () => {},
    )
  },
}

export const WithSubmenus: Story = {
  render: (props) => {
    return (
      <MenuPopoverWithContext {...props}>
        <MenuPopoverWithContext.Trigger>
          <Button text="Open Menu" level="tertiary" />
        </MenuPopoverWithContext.Trigger>

        <MenuPopoverWithContext.Content aria-label="Menu" portal>
          {Array.from({length: 3}, (_value, i) => (
            <MenuPopoverWithContext.Button key={i} text={`Menu Item ${i + 1}`} />
          ))}

          <MenuPopoverWithContext.Submenu>
            <MenuPopoverWithContext.Trigger>
              <MenuPopoverWithContext.Button text="Submenu 1" />
            </MenuPopoverWithContext.Trigger>

            <MenuPopoverWithContext.Content aria-label="Submenu 1">
              {Array.from({length: 10}, (_value, i) => (
                <MenuPopoverWithContext.Button key={i} text={`Submenu 1 Item ${i + 1}`} />
              ))}
            </MenuPopoverWithContext.Content>
          </MenuPopoverWithContext.Submenu>

          <MenuPopoverWithContext.Submenu>
            <MenuPopoverWithContext.Trigger>
              <MenuPopoverWithContext.Button text="Submenu 2" />
            </MenuPopoverWithContext.Trigger>

            <MenuPopoverWithContext.Content aria-label="Submenu 2">
              {Array.from({length: 5}, (_value, i) => (
                <MenuPopoverWithContext.Button key={i} text={`Submenu 2 Item ${i + 1}`} />
              ))}
            </MenuPopoverWithContext.Content>
          </MenuPopoverWithContext.Submenu>
        </MenuPopoverWithContext.Content>
      </MenuPopoverWithContext>
    )
  },
}
