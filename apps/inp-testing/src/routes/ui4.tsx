import 'ui4/styles.css'
import {SearchIcon} from '@sanity/icons/Search'
import {useRef, useState} from 'react'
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
  Inline,
  Radio,
  Stack,
  Switch,
  Tab,
  TabList,
  TabPanel,
  Text,
  TextInput,
  ThemeProvider,
} from 'ui4'
import {MenuButton, Menu, MenuItem, MenuDivider, MenuGroup} from 'ui4/menu'
import {Popover} from 'ui4/popover'
import {buildTheme} from 'ui4/theme'
import {ToastProvider, useToast} from 'ui4/toast'
import {Tooltip} from 'ui4/tooltip'

// Shared test sizes — keep in sync with ui5.tsx so the comparison stays fair.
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

const theme = buildTheme()

// Each section owns its state so a click re-renders that section only —
// the "blast radius" of each interaction is deliberate and isolated.
// UI 4 controls have no label prop, so labels are hand-built, as in real usage.

/** Smallest blast radius: the clicked control re-renders itself and nothing else. */
function SingleControlSection() {
  const [on, setOn] = useState(false)
  const [choice, setChoice] = useState<'one' | 'two'>('one')
  const [text, setText] = useState('')

  return (
    <Card tone="neutral" padding={4}>
      <Stack gap={3}>
        <Text size={1} weight="semibold">
          1. Single control
        </Text>
        <Text size={1}>Blast radius: this control only.</Text>
        <Inline gap={3}>
          <Switch id="single-switch" checked={on} onChange={() => setOn((value) => !value)} />
          <Text>
            <label htmlFor="single-switch">{on ? 'Switch is on' : 'Switch is off'}</label>
          </Text>
        </Inline>
        <Inline gap={3}>
          <Radio
            name="single-radios"
            id="single-radio-one"
            checked={choice === 'one'}
            onChange={() => setChoice('one')}
          />
          <Text>
            <label htmlFor="single-radio-one">Radio one</label>
          </Text>
        </Inline>
        <Inline gap={3}>
          <Radio
            name="single-radios"
            id="single-radio-two"
            checked={choice === 'two'}
            onChange={() => setChoice('two')}
          />
          <Text>
            <label htmlFor="single-radio-two">Radio two</label>
          </Text>
        </Inline>
        <TextInput
          aria-label="Single text input"
          value={text}
          onChange={(event) => setText(event.currentTarget.value)}
        />
      </Stack>
    </Card>
  )
}

function DialogSection() {
  const [dialogOpen, setDialogOpen] = useState(false)
  return (
    <Box marginY={5}>
      <Button text="Open Dialog" onClick={() => setDialogOpen(true)} />
      {dialogOpen && (
        <Dialog
          animate={true}
          id="inpDialog"
          onClose={() => setDialogOpen(false)}
          header="Dialog header"
        >
          <Box padding={4}>
            <Text>The text of the Dialog</Text>
          </Box>
        </Dialog>
      )}
    </Box>
  )
}

/** Medium blast radius: one click updates every row's checked state. */
function SelectAllSection() {
  const [checked, setChecked] = useState<boolean[]>(() => Array(ROW_COUNT).fill(false))
  const allChecked = checked.every(Boolean)

  return (
    <Card tone="neutral" padding={4}>
      <Stack gap={3}>
        <Text size={1} weight="semibold">
          2. Select all ({ROW_COUNT} rows)
        </Text>
        <Text size={1}>One click re-renders all {ROW_COUNT} rows.</Text>
        <Inline gap={3}>
          <Checkbox
            id="select-all"
            checked={allChecked}
            onChange={() => setChecked(Array(ROW_COUNT).fill(!allChecked))}
          />
          <Text>
            <label htmlFor="select-all">{allChecked ? 'Deselect all' : 'Select all'}</label>
          </Text>
        </Inline>
        <div style={scrollAreaStyle}>
          <Stack gap={2}>
            {checked.map((value, index) => (
              <Inline
                // Fixed-length list that never reorders — index is a stable key here.
                // eslint-disable-next-line react/no-array-index-key
                key={index}
                gap={3}
              >
                <Checkbox
                  id={`row-${index}`}
                  checked={value}
                  onChange={() =>
                    setChecked((previous) => previous.map((v, i) => (i === index ? !v : v)))
                  }
                />
                <Text>
                  <label htmlFor={`row-${index}`}>Row {index + 1}</label>
                </Text>
              </Inline>
            ))}
          </Stack>
        </div>
      </Stack>
    </Card>
  )
}

/** Large blast radius, style-focused: one click changes a style prop on every card. */
function ToneToggleSection() {
  const [tone, setTone] = useState<'neutral' | 'caution'>('neutral')

  return (
    <Card tone="neutral" padding={4}>
      <Stack gap={3}>
        <Text size={1} weight="semibold">
          3. Tone toggle ({TONE_CARD_COUNT} cards)
        </Text>
        <Text size={1}>One click restyles all {TONE_CARD_COUNT} cards.</Text>
        <Inline>
          <Button
            text={`Set tone: ${tone === 'neutral' ? 'caution' : 'neutral'}`}
            onClick={() => setTone((value) => (value === 'neutral' ? 'caution' : 'neutral'))}
          />
        </Inline>
        <div style={scrollAreaStyle}>
          <Grid gridTemplateColumns={5} gap={2}>
            {Array.from({length: TONE_CARD_COUNT}, (_, index) => (
              <Card key={index} padding={3} tone={tone}>
                <Text size={1}>Card {index + 1}</Text>
              </Card>
            ))}
          </Grid>
        </div>
      </Stack>
    </Card>
  )
}

/** Mount cost: one click renders (or removes) a large panel from scratch. */
function PanelSwapSection() {
  const [open, setOpen] = useState(false)

  return (
    <Card tone="neutral" padding={4}>
      <Stack gap={3}>
        <Text size={1} weight="semibold">
          4. Panel swap ({PANEL_CARD_COUNT} cards)
        </Text>
        <Text size={1}>One click mounts or unmounts {PANEL_CARD_COUNT} cards.</Text>
        <Inline>
          <Button
            text={open ? 'Close panel' : 'Open panel'}
            onClick={() => setOpen((value) => !value)}
          />
        </Inline>
        {open && (
          <div style={scrollAreaStyle}>
            <Grid gridTemplateColumns={5} gap={2}>
              {Array.from({length: PANEL_CARD_COUNT}, (_, index) => (
                <Card key={index} padding={3}>
                  <Text size={1}>Item {index + 1}</Text>
                </Card>
              ))}
            </Grid>
          </div>
        )}
      </Stack>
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
    <Card tone="neutral" padding={4}>
      <Stack gap={3}>
        <Text size={1} weight="semibold">
          5. Tooltip mount ({TOOLTIP_COUNT} tooltips)
        </Text>
        <Text size={1}>One click mounts or unmounts {TOOLTIP_COUNT} tooltip-wrapped buttons.</Text>
        <Inline gap={2}>
          <Button
            text={open ? 'Close panel' : 'Open panel'}
            onClick={() => setOpen((value) => !value)}
          />
          <Button
            text={`Update onClick prop (variant ${clickVariant})`}
            onClick={() => setClickVariant((value) => value + 1)}
          />
        </Inline>

        {open && (
          <div style={scrollAreaStyle}>
            <Inline gap={2}>
              {Array.from({length: TOOLTIP_COUNT}, (_, index) => (
                <Tooltip key={index} content="Tooltip text">
                  <Button text="Open Tooltip" onClick={handleTriggerClick} />
                </Tooltip>
              ))}
            </Inline>
          </div>
        )}
      </Stack>
    </Card>
  )
}

/** Mount cost: one click renders (or removes) a large set of popover-wrapped triggers. */
function PopoverMountSection() {
  const [open, setOpen] = useState(false)

  return (
    <Card tone="neutral" padding={4}>
      <Stack gap={3}>
        <Text size={1} weight="semibold">
          5. Popover mount ({POPOVER_COUNT} popovers)
        </Text>
        <Text size={1}>One click mounts or unmounts {TOOLTIP_COUNT} popover-wrapped buttons.</Text>
        <Inline gap={2}>
          <Button
            text={open ? 'Close panel' : 'Open panel'}
            onClick={() => setOpen((value) => !value)}
          />
        </Inline>

        {open && (
          <div style={scrollAreaStyle}>
            <Inline gap={2}>
              {Array.from({length: POPOVER_COUNT}, (_, index) => (
                <Popover key={index} content="Popover text">
                  <Button text="Open Popover" />
                </Popover>
              ))}
            </Inline>
          </div>
        )}
      </Stack>
    </Card>
  )
}

function MenuInteractionSection() {
  return (
    <Card tone="neutral" padding={4}>
      <Flex gap={3} direction="column" align="flex-start">
        <Text size={1} weight="semibold">
          6. Menu interaction
        </Text>
        <Text size={1}>Click to open menu.</Text>
        <MenuButton
          id="menu"
          button={<Button mode="bleed" text="Open Menu" />}
          menu={
            <Menu>
              <MenuItem text="Item 1" />
              <MenuDivider />
              <MenuGroup text="Open Submenu">
                <MenuItem text="Submenu Item 1" />
              </MenuGroup>
            </Menu>
          }
        />
      </Flex>
    </Card>
  )
}

function BadgeToneToggleSection() {
  const [tone, setTone] = useState<'neutral' | 'caution'>('neutral')

  return (
    <Card tone="neutral" padding={4}>
      <Stack gap={3}>
        <Text size={1} weight="semibold">
          7. Badge tone toggle ({BADGE_COUNT} badges)
        </Text>
        <Text size={1}>One click restyles all {BADGE_COUNT} badges.</Text>
        <Inline>
          <Button
            text={`Set badge tone: ${tone === 'neutral' ? 'caution' : 'neutral'}`}
            onClick={() => setTone((value) => (value === 'neutral' ? 'caution' : 'neutral'))}
          />
        </Inline>
        <div style={scrollAreaStyle}>
          <Flex wrap="wrap" gap={2}>
            {Array.from({length: BADGE_COUNT}, (_, index) => (
              <Badge key={index} tone={tone}>
                Badge {index + 1}
              </Badge>
            ))}
          </Flex>
        </div>
      </Stack>
    </Card>
  )
}

function AvatarShuffleSection() {
  const [avatars, setAvatars] = useState(['ab', 'cd', 'ef'])

  return (
    <Card tone="neutral" padding={4}>
      <Stack gap={3}>
        <Text size={1} weight="semibold">
          8. Avatar shuffle ({AVATAR_COUNT} avatar stacks)
        </Text>
        <Text size={1}>One click shuffles all {AVATAR_COUNT} avatars.</Text>
        <Inline>
          <Button
            text="Shuffle Avatars"
            onClick={() => setAvatars([...avatars].sort(() => 0.5 - Math.random()))}
          />
        </Inline>
        <div style={scrollAreaStyle}>
          <Flex wrap="wrap" gap={2}>
            {Array.from({length: AVATAR_COUNT}, (_, index) => (
              <AvatarStack key={index}>
                {avatars.map((avatar) => (
                  <Avatar key={avatar} initials={avatar} />
                ))}
              </AvatarStack>
            ))}
          </Flex>
        </div>
      </Stack>
    </Card>
  )
}

/** One click on a tab shows its panel and hides the previous panel. */
function TabSwitchSection() {
  const [selected, setSelected] = useState('overview')

  return (
    <Card tone="neutral" padding={4}>
      <Stack gap={3}>
        <Text size={1} weight="semibold">
          9. Tab switch
        </Text>
        <Text size={1}>One click on a tab shows its panel and hides the previous panel.</Text>
        <div>
          <TabList aria-label="Tab switch" gap={1}>
            {TABS.map((tab) => (
              <Tab
                key={tab.value}
                id={`tab-${tab.value}`}
                aria-controls={`panel-${tab.value}`}
                label={tab.label}
                selected={selected === tab.value}
                onClick={() => setSelected(tab.value)}
              />
            ))}
          </TabList>
          {TABS.map((tab) => (
            <TabPanel
              key={tab.value}
              id={`panel-${tab.value}`}
              aria-labelledby={`tab-${tab.value}`}
              hidden={selected !== tab.value}
            >
              <Text size={1}>{tab.label} panel</Text>
            </TabPanel>
          ))}
        </div>
      </Stack>
    </Card>
  )
}

/** Each keystroke updates a controlled search input. One click on the clear button empties it. */
function SearchInputSection() {
  const [query, setQuery] = useState('')

  return (
    <Card tone="neutral" padding={4}>
      <Stack gap={3}>
        <Text size={1} weight="semibold">
          10. Search input
        </Text>
        <Text size={1}>Type to update the input. Click the clear button to empty it.</Text>
        <TextInput
          aria-label="Search"
          icon={SearchIcon}
          clearButton
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
          onClear={() => setQuery('')}
        />
      </Stack>
    </Card>
  )
}

/**
 * Push cost: one click pushes one new toast. Toasts close after 5 seconds, so quick
 * clicks also show the cost of a push while other toasts are open.
 */
function ToastPushSection() {
  const toast = useToast()
  const pushCount = useRef(0)

  const handlePush = () => {
    pushCount.current += 1

    toast.push({
      title: `Toast ${pushCount.current}`,
      description: 'Pushed from the INP test',
      status: 'success',
    })
  }

  return (
    <Card tone="neutral" padding={4}>
      <Stack gap={3}>
        <Text size={1} weight="semibold">
          12. Toast push
        </Text>
        <Text size={1}>One click pushes one toast.</Text>
        <Button text="Push a toast" onClick={handlePush} />
      </Stack>
    </Card>
  )
}

function Ui4() {
  return (
    <ThemeProvider theme={theme}>
      <ToastProvider>
        <Stack gap={4}>
          <Heading>UI 4</Heading>
          <SingleControlSection />
          <DialogSection />
          <SelectAllSection />
          <ToneToggleSection />
          <PanelSwapSection />
          <TooltipMountSection />
          <PopoverMountSection />
          <MenuInteractionSection />
          <BadgeToneToggleSection />
          <AvatarShuffleSection />
          <TabSwitchSection />
          <SearchInputSection />
          <ToastPushSection />
        </Stack>
      </ToastProvider>
    </ThemeProvider>
  )
}

export default Ui4
