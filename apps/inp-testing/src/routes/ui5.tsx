import '@sanity/ui/styles.css'
import {
  Avatar,
  AvatarStack,
  Badge,
  Box,
  Button,
  Card,
  Checkbox,
  Dialog,
  Flex,
  Grid,
  Heading,
  HStack,
  Menu,
  MenuPopoverWithContext,
  Popover,
  PopoverWithContext,
  Radio,
  SearchInput,
  Switch,
  Tabs,
  Text,
  TextInput,
  Tooltip,
  VStack,
} from '@sanity/ui'
import {useState} from 'react'

// Shared test sizes — keep in sync with ui3.tsx so the comparison stays fair.
const ROW_COUNT = 200
const TONE_CARD_COUNT = 500
const PANEL_CARD_COUNT = 300
const TOOLTIP_COUNT = 300
const POPOVER_COUNT = 300
const BADGE_COUNT = 500
const AVATAR_COUNT = 300

const TABS = [
  {value: 'overview', label: 'Overview'},
  {value: 'activity', label: 'Activity'},
  {value: 'settings', label: 'Settings'},
]

const scrollAreaStyle = {maxHeight: 260, overflow: 'auto'} as const

// Each section owns its state so a click re-renders that section only —
// the "blast radius" of each interaction is deliberate and isolated.

/** Smallest blast radius: the clicked control re-renders itself and nothing else. */
function SingleControlSection() {
  const [on, setOn] = useState(false)
  const [choice, setChoice] = useState<'one' | 'two'>('one')
  const [text, setText] = useState('')

  return (
    <Card density="regular">
      <VStack gap={3}>
        <Text size={1} weight="semibold">
          1. Single control
        </Text>
        <Text size={1}>Blast radius: this control only.</Text>
        <Switch
          aria-label={on ? 'Switch is on' : 'Switch is off'}
          checked={on}
          onChange={() => setOn((value) => !value)}
        />
        <Radio
          name="single-radios"
          aria-label="Radio one"
          checked={choice === 'one'}
          onChange={() => setChoice('one')}
        />
        <Radio
          name="single-radios"
          aria-label="Radio two"
          checked={choice === 'two'}
          onChange={() => setChoice('two')}
        />
        <TextInput
          aria-label="Single text input"
          value={text}
          onChange={(event) => setText(event.currentTarget.value)}
        />
      </VStack>
    </Card>
  )
}

function DialogSection() {
  const [dialogOpen, setDialogOpen] = useState(false)
  return (
    <Box marginY={5}>
      <Button text="Open Dialog" onClick={() => setDialogOpen(true)} />
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} header="Dialog header">
        <Dialog.Content>
          <Text>The text of the Dialog</Text>
        </Dialog.Content>
      </Dialog>
    </Box>
  )
}

/** Medium blast radius: one click updates every row's checked state. */
function SelectAllSection() {
  const [checked, setChecked] = useState<boolean[]>(() => Array(ROW_COUNT).fill(false))
  const allChecked = checked.every(Boolean)

  return (
    <Card density="regular">
      <VStack gap={3}>
        <Text size={1} weight="semibold">
          2. Select all ({ROW_COUNT} rows)
        </Text>
        <Text size={1}>One click re-renders all {ROW_COUNT} rows.</Text>
        <Checkbox
          aria-label={allChecked ? 'Deselect all' : 'Select all'}
          checked={allChecked}
          onChange={() => setChecked(Array(ROW_COUNT).fill(!allChecked))}
        />
        <div style={scrollAreaStyle}>
          <VStack gap={2}>
            {checked.map((value, index) => (
              <Checkbox
                // Fixed-length list that never reorders — index is a stable key here.
                // eslint-disable-next-line react/no-array-index-key
                key={index}
                aria-label={`Row ${index + 1}`}
                checked={value}
                onChange={() =>
                  setChecked((previous) => previous.map((v, i) => (i === index ? !v : v)))
                }
              />
            ))}
          </VStack>
        </div>
      </VStack>
    </Card>
  )
}

/** Large blast radius, style-focused: one click changes a style prop on every card. */
function ToneToggleSection() {
  const [tone, setTone] = useState<'neutral' | 'caution'>('neutral')

  return (
    <Card density="regular">
      <VStack gap={3}>
        <Text size={1} weight="semibold">
          3. Tone toggle ({TONE_CARD_COUNT} cards)
        </Text>
        <Text size={1}>One click restyles all {TONE_CARD_COUNT} cards.</Text>
        <div>
          <Button
            text={`Set tone: ${tone === 'neutral' ? 'caution' : 'neutral'}`}
            onClick={() => setTone((value) => (value === 'neutral' ? 'caution' : 'neutral'))}
          />
        </div>
        <div style={scrollAreaStyle}>
          <Grid gridTemplateColumns="repeat(5, 1fr)" gap={2}>
            {Array.from({length: TONE_CARD_COUNT}, (_, index) => (
              <Card key={index} density="compact" tone={tone}>
                <Text size={1}>Card {index + 1}</Text>
              </Card>
            ))}
          </Grid>
        </div>
      </VStack>
    </Card>
  )
}

/** Mount cost: one click renders (or removes) a large panel from scratch. */
function PanelSwapSection() {
  const [open, setOpen] = useState(false)

  return (
    <Card density="regular">
      <VStack gap={3}>
        <Text size={1} weight="semibold">
          4. Panel swap ({PANEL_CARD_COUNT} cards)
        </Text>
        <Text size={1}>One click mounts or unmounts {PANEL_CARD_COUNT} cards.</Text>
        <div>
          <Button
            text={open ? 'Close panel' : 'Open panel'}
            onClick={() => setOpen((value) => !value)}
          />
        </div>
        {open && (
          <div style={scrollAreaStyle}>
            <Grid gridTemplateColumns="repeat(5, 1fr)" gap={2}>
              {Array.from({length: PANEL_CARD_COUNT}, (_, index) => (
                <Card key={index} density="compact">
                  <Text size={1}>Item {index + 1}</Text>
                </Card>
              ))}
            </Grid>
          </div>
        )}
      </VStack>
    </Card>
  )
}

/** Mount cost: one click renders (or removes) a large set of tooltip-wrapped triggers. */
function TooltipMountSection() {
  const [open, setOpen] = useState(false)
  const [clickVariant, setClickVariant] = useState(0)

  // oxlint-disable-next-line no-console
  const handleTriggerClick = () => console.log(`Tooltip trigger clicked (variant ${clickVariant})`)

  return (
    <Card density="regular">
      <VStack gap={3}>
        <Text size={1} weight="semibold">
          5. Tooltip mount ({TOOLTIP_COUNT} tooltips)
        </Text>
        <Text size={1}>One click mounts or unmounts {TOOLTIP_COUNT} tooltip-wrapped buttons.</Text>
        <HStack gap={2}>
          <Button
            text={open ? 'Close panel' : 'Open panel'}
            onClick={() => setOpen((value) => !value)}
          />
          <Button
            text={`Update onClick prop (variant ${clickVariant})`}
            onClick={() => setClickVariant((value) => value + 1)}
          />
        </HStack>

        {open && (
          <div style={scrollAreaStyle}>
            <HStack gap={2}>
              {Array.from({length: TOOLTIP_COUNT}, (_, index) => (
                <Tooltip key={index} content="Tooltip text">
                  <Button text="Open Tooltip" onClick={handleTriggerClick} />
                </Tooltip>
              ))}
            </HStack>
          </div>
        )}
      </VStack>
    </Card>
  )
}

/** Mount cost: one click renders (or removes) a large set of popover-wrapped triggers. */
function PopoverMountSection() {
  const [open, setOpen] = useState(false)

  return (
    <Card density="regular">
      <VStack gap={3}>
        <Text size={1} weight="semibold">
          5. Popover mount ({POPOVER_COUNT} popovers)
        </Text>
        <Text size={1}>One click mounts or unmounts {POPOVER_COUNT} popover-wrapped buttons.</Text>
        <HStack gap={2}>
          <Button
            text={open ? 'Close panel' : 'Open panel'}
            onClick={() => setOpen((value) => !value)}
          />
        </HStack>

        {open && (
          <div style={scrollAreaStyle}>
            <HStack gap={2}>
              {Array.from({length: POPOVER_COUNT}, (_, index) => (
                <Popover key={index} content="Popover content">
                  <Button text="Open Popover" />
                </Popover>
              ))}
            </HStack>
          </div>
        )}
      </VStack>
    </Card>
  )
}

function MenuInteractionSection() {
  return (
    <Card density="regular">
      <Flex gap={3} flexDirection="column" alignItems="flex-start">
        <Text size={1} weight="semibold">
          7. Menu interaction
        </Text>
        <Text size={1}>Click to open menu.</Text>

        <Menu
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
          placement="bottom-start"
        >
          <Button level="tertiary" text="Menu Popover" />
        </Menu>
      </Flex>
    </Card>
  )
}

function PopoverWithContextMountSection() {
  const [open, setOpen] = useState(false)

  return (
    <Card density="regular">
      <VStack gap={3}>
        <Text size={1} weight="semibold">
          6. PopoverWithContext mount ({POPOVER_COUNT} popovers)
        </Text>
        <Text size={1}>
          One click mounts or unmounts {POPOVER_COUNT} compound popover-wrapped buttons.
        </Text>
        <HStack gap={2}>
          <Button
            text={open ? 'Close panel' : 'Open panel'}
            onClick={() => setOpen((value) => !value)}
          />
        </HStack>

        {open && (
          <div style={scrollAreaStyle}>
            <HStack gap={2}>
              {Array.from({length: POPOVER_COUNT}, (_, index) => (
                <PopoverWithContext key={index}>
                  <PopoverWithContext.Trigger>
                    <Button text="Open Popover" />
                  </PopoverWithContext.Trigger>
                  <PopoverWithContext.Content>Popover content</PopoverWithContext.Content>
                </PopoverWithContext>
              ))}
            </HStack>
          </div>
        )}
      </VStack>
    </Card>
  )
}

function MenuPopoverWithContextInteractionSection() {
  return (
    <Card density="regular">
      <Flex gap={3} flexDirection="column" alignItems="flex-start">
        <Text size={1} weight="semibold">
          7b. MenuPopoverWithContext interaction
        </Text>
        <Text size={1}>Click to open compound menu.</Text>

        <MenuPopoverWithContext>
          <MenuPopoverWithContext.Trigger>
            <Button level="tertiary" text="Menu Popover" />
          </MenuPopoverWithContext.Trigger>
          <MenuPopoverWithContext.Content aria-label="Menu" placement="bottom-start">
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
      </Flex>
    </Card>
  )
}

function BadgeToneToggleSection() {
  const [tone, setTone] = useState<'neutral' | 'caution'>('neutral')

  return (
    <Card density="regular">
      <VStack gap={3}>
        <Text size={1} weight="semibold">
          8. Badge tone toggle ({BADGE_COUNT} badges)
        </Text>
        <Text size={1}>One click restyles all {BADGE_COUNT} badges.</Text>
        <div>
          <Button
            text={`Set badge tone: ${tone === 'neutral' ? 'caution' : 'neutral'}`}
            onClick={() => setTone((value) => (value === 'neutral' ? 'caution' : 'neutral'))}
          />
        </div>
        <div style={scrollAreaStyle}>
          <Flex flexWrap="wrap" gap={2}>
            {Array.from({length: BADGE_COUNT}, (_, index) => (
              <Badge key={index} tone={tone} text={`Badge ${index + 1}`} />
            ))}
          </Flex>
        </div>
      </VStack>
    </Card>
  )
}

function AvatarShuffleSection() {
  const [avatars, setAvatars] = useState(['ab', 'cd', 'ef'])

  return (
    <Card density="regular">
      <VStack gap={3}>
        <Text size={1} weight="semibold">
          9. Avatar shuffle ({AVATAR_COUNT} avatar stacks)
        </Text>
        <Text size={1}>One click shuffles all {AVATAR_COUNT} avatars.</Text>
        <div>
          <Button
            text="Shuffle Avatars"
            onClick={() => setAvatars([...avatars].sort(() => 0.5 - Math.random()))}
          />
        </div>
        <div style={scrollAreaStyle}>
          <Flex flexWrap="wrap" gap={2}>
            {Array.from({length: AVATAR_COUNT}, (_, index) => (
              <AvatarStack key={index}>
                {avatars.map((avatar) => (
                  <Avatar key={avatar} name={avatar} />
                ))}
              </AvatarStack>
            ))}
          </Flex>
        </div>
      </VStack>
    </Card>
  )
}

/** One click on a tab shows its panel and hides the previous panel. */
function TabSwitchSection() {
  const [selected, setSelected] = useState('overview')

  return (
    <Card density="regular">
      <VStack gap={3}>
        <Text size={1} weight="semibold">
          10. Tab switch
        </Text>
        <Text size={1}>One click on a tab shows its panel and hides the previous panel.</Text>
        <Tabs value={selected} onValueChange={setSelected}>
          <Tabs.List aria-label="Tab switch">
            {TABS.map((tab) => (
              <Tabs.Tab key={tab.value} label={tab.label} value={tab.value} />
            ))}
          </Tabs.List>
          {TABS.map((tab) => (
            <Tabs.Panel key={tab.value} value={tab.value}>
              <Text size={1}>{tab.label} panel</Text>
            </Tabs.Panel>
          ))}
        </Tabs>
      </VStack>
    </Card>
  )
}

/** Each keystroke updates a controlled search input. One click on the clear button empties it. */
function SearchInputSection() {
  const [query, setQuery] = useState('')

  return (
    <Card density="regular">
      <VStack gap={3}>
        <Text size={1} weight="semibold">
          11. Search input
        </Text>
        <Text size={1}>Type to update the input. Click the clear button to empty it.</Text>
        <SearchInput
          aria-label="Search"
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
        />
      </VStack>
    </Card>
  )
}

function Ui5() {
  return (
    <VStack gap={4}>
      <Heading as="h2">UI 5</Heading>
      <SingleControlSection />
      <DialogSection />
      <SelectAllSection />
      <ToneToggleSection />
      <PanelSwapSection />
      <TooltipMountSection />
      <PopoverMountSection />
      <PopoverWithContextMountSection />
      <MenuInteractionSection />
      <MenuPopoverWithContextInteractionSection />
      <BadgeToneToggleSection />
      <AvatarShuffleSection />
      <TabSwitchSection />
      <SearchInputSection />
    </VStack>
  )
}

export default Ui5
