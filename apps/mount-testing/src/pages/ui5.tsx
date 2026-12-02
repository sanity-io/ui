import '@sanity/ui/styles.css'
import {AddIcon} from '@sanity/icons/Add'
import {EditIcon} from '@sanity/icons/Edit'
import {
  Avatar,
  AvatarStack,
  Badge,
  Box,
  Button,
  Card,
  Checkbox,
  Code,
  Container,
  Divider,
  Flex,
  Grid,
  Eyebrow,
  Heading,
  Hotkeys,
  HStack,
  Icon,
  IconButton,
  Indicator,
  IndicatorStack,
  KBD,
  Link,
  List,
  PressArea,
  Radio,
  SearchInput,
  Select,
  SkipToContent,
  Spinner,
  Switch,
  Tabs,
  Text,
  TextArea,
  TextInput,
  Tooltip,
  TooltipGroup,
  VisuallyHidden,
  VStack,
  Popover,
  PopoverWithContext,
  Menu,
  MenuPopoverWithContext,
} from '@sanity/ui'
import {Profiler} from 'react'

const count = 3000
const iterator = [...Array(count).keys()]

function noop() {}

function handleOnRender(
  id: string,
  phase: string,
  actualDuration: number,
  baseDuration: number,
  startTime: number,
  commitTime: number,
) {
  const value = {id, phase, actualDuration, baseDuration, startTime, commitTime}
  const perComponent = actualDuration / count
  /* eslint-disable-next-line no-console */
  console.log(JSON.stringify(value, null, 2))
  /* eslint-disable-next-line no-console */
  console.log(`per ${id} component: ${perComponent}`)
}

export default function Ui5() {
  return (
    <div>
      <h1>UI v5</h1>

      <h2>{count} Boxes</h2>
      <Profiler id="Box" onRender={handleOnRender}>
        {iterator.map((i) => (
          <Box key={i} padding={3} marginBottom={2}>
            <span>Box content</span>
          </Box>
        ))}
      </Profiler>

      <h2>{count} Flexes</h2>
      <Profiler id="Flex" onRender={handleOnRender}>
        {iterator.map((i) => (
          <Flex key={i} flexDirection="column" gap={3}>
            <span>Flex content</span>
            <span>Flex content</span>
            <span>Flex content</span>
          </Flex>
        ))}
      </Profiler>

      <h2>{count} Grids</h2>
      <Profiler id="Grid" onRender={handleOnRender}>
        {iterator.map((i) => (
          <Grid key={i} gridAutoFlow="column" gap={3}>
            <span>Grid content</span>
            <span>Grid content</span>
            <span>Grid content</span>
            <span>Grid content</span>
          </Grid>
        ))}
      </Profiler>

      <h2>{count} HStacks</h2>
      <Profiler id="HStack" onRender={handleOnRender}>
        {iterator.map((i) => (
          <HStack key={i} gap={3}>
            <span>HStack content</span>
            <span>HStack content</span>
          </HStack>
        ))}
      </Profiler>

      <h2>{count} VStacks</h2>
      <Profiler id="VStack" onRender={handleOnRender}>
        {iterator.map((i) => (
          <VStack key={i} gap={3}>
            <span>VStack content</span>
            <span>VStack content</span>
          </VStack>
        ))}
      </Profiler>

      <h2>{count} Containers</h2>
      <Profiler id="Container" onRender={handleOnRender}>
        {iterator.map((i) => (
          <Container key={i} size={1}>
            <span>Container content</span>
          </Container>
        ))}
      </Profiler>

      <h2>{count} Cards</h2>
      <Profiler id="Card" onRender={handleOnRender}>
        {iterator.map((i) => (
          <Card key={i} density={['regular', 'loose']} marginBottom={2}>
            <span>Card content</span>
          </Card>
        ))}
      </Profiler>

      <h2>{count} Dividers</h2>
      <Profiler id="Divider" onRender={handleOnRender}>
        {iterator.map((i) => (
          <Divider key={i} />
        ))}
      </Profiler>

      <h2>{count} Eyebrows</h2>
      <Profiler id="Eyebrow" onRender={handleOnRender}>
        {iterator.map((i) => (
          <Eyebrow key={i} size={2} muted>
            Eyebrow
          </Eyebrow>
        ))}
      </Profiler>

      <h2>{count} Headings</h2>
      <Profiler id="Heading" onRender={handleOnRender}>
        {iterator.map((i) => (
          <Heading key={i} as="h2" size={2}>
            Heading
          </Heading>
        ))}
      </Profiler>

      <h2>{count} Texts</h2>
      <Profiler id="Text" onRender={handleOnRender}>
        {iterator.map((i) => (
          <Text key={i} size={2} muted>
            Text
          </Text>
        ))}
      </Profiler>

      <h2>{count} Codes</h2>
      <Profiler id="Code" onRender={handleOnRender}>
        {iterator.map((i) => (
          <Code key={i}>const code = true</Code>
        ))}
      </Profiler>

      <h2>{count} Buttons</h2>
      <Profiler id="Button" onRender={handleOnRender}>
        {iterator.map((i) => (
          <Button key={i} text="Button" />
        ))}
      </Profiler>

      <h2>{count} IconButtons</h2>
      <Profiler id="IconButton" onRender={handleOnRender}>
        {iterator.map((i) => (
          <IconButton key={i} aria-label="Edit" icon={EditIcon} />
        ))}
      </Profiler>

      <h2>{count} Checkboxes</h2>
      <Profiler id="Checkbox" onRender={handleOnRender}>
        {iterator.map((i) => (
          <Checkbox key={i} aria-label="Checkbox" />
        ))}
      </Profiler>

      <h2>{count} Switches</h2>
      <Profiler id="Switch" onRender={handleOnRender}>
        {iterator.map((i) => (
          <Switch key={i} aria-label="Switch" />
        ))}
      </Profiler>

      <h2>{count} Radios</h2>
      <Profiler id="Radio" onRender={handleOnRender}>
        {iterator.map((i) => (
          <Radio key={i} name="radio" aria-label="Radio" />
        ))}
      </Profiler>

      <h2>{count} Selects</h2>
      <Profiler id="Select" onRender={handleOnRender}>
        {iterator.map((i) => (
          <Select key={i} aria-label="Select">
            <option>First</option>
            <option>Second</option>
            <option>Third</option>
          </Select>
        ))}
      </Profiler>

      <h2>{count} TextAreas</h2>
      <Profiler id="TextArea" onRender={handleOnRender}>
        {iterator.map((i) => (
          <TextArea key={i} aria-label="Text area" />
        ))}
      </Profiler>

      <h2>{count} TextInputs</h2>
      <Profiler id="TextInput" onRender={handleOnRender}>
        {iterator.map((i) => (
          <TextInput key={i} aria-label="Text input" />
        ))}
      </Profiler>

      <h2>{count} SearchInputs</h2>
      <Profiler id="SearchInput" onRender={handleOnRender}>
        {iterator.map((i) => (
          <SearchInput key={i} aria-label="Search" />
        ))}
      </Profiler>

      <h2>{count} Links</h2>
      <Profiler id="Link" onRender={handleOnRender}>
        {iterator.map((i) => (
          <Link key={i} href="https://www.sanity.io">
            Sanity
          </Link>
        ))}
      </Profiler>

      <h2>{count} PressAreas</h2>
      <Profiler id="PressArea" onRender={handleOnRender}>
        {iterator.map((i) => (
          <PressArea key={i}>
            <Card tone="neutral">Press area content</Card>
          </PressArea>
        ))}
      </Profiler>

      <h2>{count} Spinners</h2>
      <Profiler id="Spinner" onRender={handleOnRender}>
        {iterator.map((i) => (
          <Spinner key={i} />
        ))}
      </Profiler>

      <h2>{count} Indicators</h2>
      <Profiler id="Indicator" onRender={handleOnRender}>
        {iterator.map((i) => (
          <Indicator key={i} tone="critical" label="Indicator" />
        ))}
      </Profiler>

      <h2>{count} IndicatorStacks</h2>
      <Profiler id="IndicatorStack" onRender={handleOnRender}>
        {iterator.map((i) => (
          <IndicatorStack key={i}>
            <Indicator tone="critical" label="Critical" />
            <Indicator tone="positive" label="Positive" />
          </IndicatorStack>
        ))}
      </Profiler>

      <h2>{count} Tooltips</h2>
      <Profiler id="Tooltip" onRender={handleOnRender}>
        {iterator.map((i) => (
          <Tooltip key={i} content="Tooltip">
            <Button text="Open tooltip" />
          </Tooltip>
        ))}
      </Profiler>

      <h2>{count} TooltipGroups</h2>
      <Profiler id="TooltipGroup" onRender={handleOnRender}>
        {iterator.map((i) => (
          <TooltipGroup key={i} as={HStack} gap={2}>
            <Tooltip content="Tooltip 1">
              <Button text="Open 1" />
            </Tooltip>
            <Tooltip content="Tooltip 2">
              <Button text="Open 2" />
            </Tooltip>
          </TooltipGroup>
        ))}
      </Profiler>

      <h2>{count} Icons</h2>
      <Profiler id="Icon" onRender={handleOnRender}>
        {iterator.map((i) => (
          <Icon key={i} icon={AddIcon} />
        ))}
      </Profiler>

      <h2>{count} Lists</h2>
      <Profiler id="List" onRender={handleOnRender}>
        {iterator.map((i) => (
          <List key={i}>
            <List.Item>
              <List.ItemButton
                end={<Icon size={1} icon={EditIcon} />}
                text="Item title"
                subtext="Item subtitle"
              />
            </List.Item>
          </List>
        ))}
      </Profiler>

      <h2>{count} SkipToContents</h2>
      <Profiler id="SkipToContent" onRender={handleOnRender}>
        {iterator.map((i) => (
          <SkipToContent key={i} href="#main" target="_self" label="Skip to content" />
        ))}
      </Profiler>

      <h2>{count} VisuallyHiddens</h2>
      <Profiler id="VisuallyHidden" onRender={handleOnRender}>
        {iterator.map((i) => (
          <VisuallyHidden key={i}>Hidden content</VisuallyHidden>
        ))}
      </Profiler>

      <h2>{count} Badges</h2>
      <Profiler id="Badge" onRender={handleOnRender}>
        {iterator.map((i) => (
          <Badge key={i} text="Badge" />
        ))}
      </Profiler>

      <h2>{count} KBDs</h2>
      <Profiler id="KBD" onRender={handleOnRender}>
        {iterator.map((i) => (
          <KBD key={i} text="A" />
        ))}
      </Profiler>

      <h2>{count} Hotkeys</h2>
      <Profiler id="Hotkeys" onRender={handleOnRender}>
        {iterator.map((i) => (
          <Hotkeys key={i} keys={['A', 'B', 'C']} />
        ))}
      </Profiler>

      <h2>{count} Avatars & Avatar Stacks</h2>
      <Profiler id="Avatar" onRender={handleOnRender}>
        {iterator.map((i) => (
          <AvatarStack key={i}>
            <Avatar name="AB" />
          </AvatarStack>
        ))}
      </Profiler>

      <h2>{count} Tabs</h2>
      <Profiler id="Tabs" onRender={handleOnRender}>
        {iterator.map((i) => (
          // Values include the index so the ids that Tabs builds from them are unique
          <Tabs key={i} value={`${i}-one`} onValueChange={noop}>
            <Tabs.List aria-label="Tabs">
              <Tabs.Tab label="Tab one" value={`${i}-one`} />
              <Tabs.Tab label="Tab two" value={`${i}-two`} />
            </Tabs.List>
            <Tabs.Panel value={`${i}-one`}>Panel one</Tabs.Panel>
            <Tabs.Panel value={`${i}-two`}>Panel two</Tabs.Panel>
          </Tabs>
        ))}
      </Profiler>

      <h2>{count} Compositions</h2>
      <Profiler id="Composition" onRender={handleOnRender}>
        {iterator.map((i) => (
          <Card key={i} density={['regular', 'loose']} marginBottom={2}>
            <Flex flexDirection="column" gap={3}>
              <Heading as="h3" size={3}>
                Card content
              </Heading>
              <Box padding={3}>
                <Text size={1} muted>
                  This is a card{' '}
                </Text>
              </Box>
            </Flex>
          </Card>
        ))}
      </Profiler>

      <h2>{count} Popover</h2>
      <Profiler id="Popover" onRender={handleOnRender}>
        {iterator.map((i) => (
          <Popover key={i} content="Popover Content">
            <Button level="tertiary" text="Open Popover" />
          </Popover>
        ))}
      </Profiler>

      <h2>{count} PopoverWithContext</h2>
      <Profiler id="PopoverWithContext" onRender={handleOnRender}>
        {iterator.map((i) => (
          <PopoverWithContext key={i}>
            <PopoverWithContext.Trigger>
              <Button level="tertiary" text="Open Popover" />
            </PopoverWithContext.Trigger>
            <PopoverWithContext.Content>Popover Content</PopoverWithContext.Content>
          </PopoverWithContext>
        ))}
      </Profiler>

      <h2>{count} Menu</h2>
      <Profiler id="Menu" onRender={handleOnRender}>
        {iterator.map((i) => (
          <Menu
            key={i}
            menu={
              <Menu.Content aria-label="Menu">
                <Menu.Button text="Item 1" />
                <Menu.Divider />
                <Menu.Submenu
                  menu={
                    <Menu.Content aria-label="Submenu">
                      <Menu.Button text="Submenu Item 1" />
                    </Menu.Content>
                  }
                >
                  <Menu.Button text="Open Submenu" />
                </Menu.Submenu>
              </Menu.Content>
            }
          >
            <Button level="tertiary" text="Open Menu" />
          </Menu>
        ))}
      </Profiler>

      <h2>{count} MenuPopoverWithContext</h2>
      <Profiler id="MenuPopoverWithContext" onRender={handleOnRender}>
        {iterator.map((i) => (
          <MenuPopoverWithContext key={i}>
            <MenuPopoverWithContext.Trigger>
              <Button level="tertiary" text="Open Menu" />
            </MenuPopoverWithContext.Trigger>
            <MenuPopoverWithContext.Content aria-label="Menu">
              <MenuPopoverWithContext.Button text="Item 1" />
              <MenuPopoverWithContext.Divider />
              <MenuPopoverWithContext.Submenu>
                <MenuPopoverWithContext.Trigger>
                  <MenuPopoverWithContext.Button text="Open Submenu" />
                </MenuPopoverWithContext.Trigger>
                <MenuPopoverWithContext.Content aria-label="Submenu">
                  <MenuPopoverWithContext.Button text="Submenu Item 1" />
                </MenuPopoverWithContext.Content>
              </MenuPopoverWithContext.Submenu>
            </MenuPopoverWithContext.Content>
          </MenuPopoverWithContext>
        ))}
      </Profiler>
    </div>
  )
}
