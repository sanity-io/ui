import {
  Badge,
  Box,
  Button,
  Card,
  Checkbox,
  Container,
  Dialog,
  Divider,
  Heading,
  HStack,
  Link,
  Radio,
  SearchInput,
  Switch,
  Tabs,
  Text,
  TextInput,
  Toaster,
  useToast,
  VStack,
} from '@sanity/ui'

import '@sanity/ui/styles.css'
import {useState} from 'react'

// Pushes one toast that stays open (no time limit), so the monitor can measure its DOM.
// It must be a child of the toast provider, because it calls useToast().
function SubspaceMessageButton() {
  const toast = useToast()

  return (
    <Button
      text="Send a subspace message"
      onClick={() =>
        toast.push({
          title: 'Message received',
          description: 'Starfleet Command acknowledges your report.',
          tone: 'positive',
          closable: true,
          duration: Infinity,
        })
      }
    />
  )
}

function Ui5() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [station, setStation] = useState('bridge')

  return (
    <Toaster>
      <Box margin={4}>
        <Heading as="h2" marginBottom={5}>
          UI 5
        </Heading>
        <Text as="p" marginBottom={4}>
          A measure of the USS Sanity’s DOM engines
        </Text>
        <Box marginY={5}>
          <Button text="Open a hailing frequency" onClick={() => setDialogOpen(true)} />
          <Dialog
            open={dialogOpen}
            onClose={() => setDialogOpen(false)}
            header="Greetings, Admiral"
          >
            <Dialog.Content>
              <Text>I believe you’ll find everything is in order for the festivities.</Text>
            </Dialog.Content>
          </Dialog>
        </Box>
        <Box marginY={5}>
          <SubspaceMessageButton />
        </Box>
        <Card tone="neutral" density="loose">
          <Container size={2} marginLeft={0}>
            <VStack gap={[1, 2]}>
              <Checkbox name="checkboxes" aria-label="Hey" defaultChecked />
              <Checkbox name="checkboxes" aria-label="Ho" />
              <Card>
                <HStack gap={3}>
                  <Radio name="radios" aria-label="Let's go" defaultChecked />
                  <Radio name="radios" aria-label="Let's not go" />
                </HStack>
              </Card>
              <Switch aria-label="Engage warp drive" />
              <TextInput aria-label="Set stardate" />
              <SearchInput aria-label="Search the ship’s logs" />
            </VStack>
          </Container>
          <Divider marginY={4} />
          <Box marginY={3}>
            <HStack gap={3}>
              <Button density="loose" text="Make it so, Number One" />
              <Button
                density="loose"
                level="secondary"
                tone="critical"
                text="Belay that order, Commander"
              />
              <Link href="https://example.org">Refer to the Prime Directive</Link>
            </HStack>
          </Box>
          <Box marginY={3}>
            <HStack gap={2}>
              <Badge tone="positive" text="Shields nominal" />
              <Badge tone="caution" text="Deflector array offline" />
              <Badge tone="critical" text="Warp core breach" />
            </HStack>
          </Box>
          <Box marginY={3}>
            <Tabs value={station} onValueChange={setStation}>
              <Tabs.List aria-label="Ship stations">
                <Tabs.Tab label="Bridge" value="bridge" />
                <Tabs.Tab label="Engineering" value="engineering" />
                <Tabs.Tab label="Sickbay" value="sickbay" />
              </Tabs.List>
              <Tabs.Panel value="bridge">
                <Text>All stations report ready.</Text>
              </Tabs.Panel>
              <Tabs.Panel value="engineering">
                <Text>Dilithium matrix stable.</Text>
              </Tabs.Panel>
              <Tabs.Panel value="sickbay">
                <Text>No patients on the ward.</Text>
              </Tabs.Panel>
            </Tabs>
          </Box>
        </Card>
      </Box>
    </Toaster>
  )
}

export default Ui5
