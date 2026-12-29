import {Avatar, AvatarStack, List, Popover, PressArea, Text} from '@sanity/ui'

// PressArea renders the button that opens the Popover, and the AvatarStack inside it
// is not interactive. The Popover content sits outside the PressArea and lists everyone.
export function Example() {
  const people = ['Sam Lee', 'Priya Shah', 'Jordan Kim', 'Ada Lovelace', 'Ben Ortiz']

  return (
    <Popover>
      <Popover.Trigger>
        <PressArea aria-label="Show all 5 collaborators">
          <AvatarStack maxLength={3}>
            {people.map((name) => (
              <Avatar key={name} name={name} />
            ))}
          </AvatarStack>
        </PressArea>
      </Popover.Trigger>
      <Popover.Content>
        <List>
          {people.map((name) => (
            <List.Item key={name}>
              <Text size={1}>{name}</Text>
            </List.Item>
          ))}
        </List>
      </Popover.Content>
    </Popover>
  )
}
