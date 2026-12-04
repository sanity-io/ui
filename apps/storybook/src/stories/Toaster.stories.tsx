import type {Meta, StoryObj} from '@storybook/react-vite'
import {Component, type ReactNode, useRef} from 'react'
import {expect, fireEvent, userEvent, waitFor} from 'storybook/test'

import {Button} from '../../../../packages/ui/src/components/button/Button'
import {HStack} from '../../../../packages/ui/src/components/h-stack/HStack'
import {Toaster} from '../../../../packages/ui/src/components/toast/Toaster'
import {useToast} from '../../../../packages/ui/src/components/toast/useToast'
import {TOAST_TONE} from '../../../../packages/ui/src/types/Toast'

const meta: Meta<typeof Toaster> = {
  title: 'Components/Toaster',
  component: Toaster,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Toaster>

function ToastDemo() {
  const {push} = useToast()

  return (
    <HStack gap={3}>
      {TOAST_TONE.map((tone) => (
        <Button
          key={tone}
          text={`Push ${tone}`}
          onClick={() => push({title: `A ${tone} toast`, tone, closable: true})}
        />
      ))}
      <Button
        text="Update by id"
        onClick={() =>
          push({
            id: 'fixed',
            title: `Updated at ${new Date().toLocaleTimeString()}`,
            closable: true,
          })
        }
      />
    </HStack>
  )
}

export const Default: Story = {
  render: () => (
    <Toaster>
      <ToastDemo />
    </Toaster>
  ),
}

// Short durations keep the tests fast. PAUSE_CHECK is longer than TEST_DURATION,
// so a toast that is still present after PAUSE_CHECK must be paused.
const TEST_DURATION = 300
const PAUSE_CHECK = 700

const REMOVAL_TIMEOUT = {timeout: 2000}

// The announcer repeats each toast's text in a hidden live region, so text queries
// must match only text inside a visible Toast
const TOAST_TEXT = {selector: '[data-ui="Toast"] *'}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// Pushes closable toasts titled "Toast 1", "Toast 2", and so on
function TestPusher() {
  const {push} = useToast()
  const count = useRef(0)

  return (
    <Button
      text="Push toast"
      onClick={() => {
        count.current += 1
        push({title: `Toast ${count.current}`, closable: true, duration: TEST_DURATION})
      }}
    />
  )
}

const renderTestPusher = () => (
  <Toaster>
    <TestPusher />
  </Toaster>
)

// Tests that hover and focus pause the auto-close timers
// Runs only with Vitest, not surfaced in Storybook
export const PauseTimers: Story = {
  tags: ['!dev', '!autodocs'],
  render: renderTestPusher,
  play: async ({canvas, step}) => {
    const pushButton = canvas.getByRole('button', {name: 'Push toast'})

    await step('Hover pauses the timer, and unhover resumes it', async () => {
      await userEvent.click(pushButton)
      const toast = await canvas.findByText('Toast 1', TOAST_TEXT)

      // The toasts are in a "Notifications" landmark, inside a list
      const region = canvas.getByRole('region', {name: 'Notifications'})
      await expect(region).toContainElement(toast)
      await expect(toast.closest('ol')?.parentElement).toBe(region)

      await userEvent.hover(toast)
      await wait(PAUSE_CHECK)
      await expect(canvas.getByText('Toast 1', TOAST_TEXT)).toBeInTheDocument()

      await userEvent.unhover(toast)
      await waitFor(
        () => expect(canvas.queryByText('Toast 1', TOAST_TEXT)).toBeNull(),
        REMOVAL_TIMEOUT,
      )
    })

    await step('Focus on a close button pauses the timer, and focus out resumes it', async () => {
      await userEvent.click(pushButton)
      await canvas.findByText('Toast 2', TOAST_TEXT)

      await userEvent.tab()
      await expect(canvas.getByRole('button', {name: 'Dismiss: Toast 2'})).toHaveFocus()
      await wait(PAUSE_CHECK)
      await expect(canvas.getByText('Toast 2', TOAST_TEXT)).toBeInTheDocument()

      // Tab past the last toast, so that focus leaves the Toaster
      await userEvent.tab()
      await expect(canvas.queryByRole('button', {name: 'Dismiss: Toast 2'})).not.toHaveFocus()
      await waitFor(
        () => expect(canvas.queryByText('Toast 2', TOAST_TEXT)).toBeNull(),
        REMOVAL_TIMEOUT,
      )
    })

    await step('A mouse close resets the hover pause for the other toasts', async () => {
      await userEvent.click(pushButton)
      await userEvent.click(pushButton)
      await canvas.findByText('Toast 4', TOAST_TEXT)

      // The pointer is over Toast 3 when it is removed, so no pointerleave event follows
      await userEvent.click(canvas.getByRole('button', {name: 'Dismiss: Toast 3'}))
      await waitFor(() => expect(canvas.queryByText('Toast 3', TOAST_TEXT)).toBeNull())

      await waitFor(
        () => expect(canvas.queryByText('Toast 4', TOAST_TEXT)).toBeNull(),
        REMOVAL_TIMEOUT,
      )
    })
  },
}

// Tests where focus goes when a toast closes
// Runs only with Vitest, not surfaced in Storybook
export const FocusRestoration: Story = {
  tags: ['!dev', '!autodocs'],
  render: renderTestPusher,
  play: async ({canvas, step}) => {
    const pushButton = canvas.getByRole('button', {name: 'Push toast'})

    await step('A keyboard close returns focus to the element focused before', async () => {
      await userEvent.click(pushButton)
      await canvas.findByText('Toast 1', TOAST_TEXT)

      await userEvent.tab()
      await userEvent.keyboard('{Enter}')

      await waitFor(() => expect(canvas.queryByText('Toast 1', TOAST_TEXT)).toBeNull())
      await expect(pushButton).toHaveFocus()
    })

    await step(
      'Focus returns to the page, not the previous toast, and the other timers resume',
      async () => {
        await userEvent.click(pushButton)
        await userEvent.click(pushButton)
        await canvas.findByText('Toast 3', TOAST_TEXT)

        // Move focus through Toast 2 to Toast 3, then close Toast 3
        await userEvent.tab()
        await userEvent.tab()
        await expect(canvas.getByRole('button', {name: 'Dismiss: Toast 3'})).toHaveFocus()
        await userEvent.keyboard('{Enter}')

        await expect(pushButton).toHaveFocus()
        await waitFor(
          () => expect(canvas.queryByText('Toast 2', TOAST_TEXT)).toBeNull(),
          REMOVAL_TIMEOUT,
        )
      },
    )

    await step('A timer close does not move focus', async () => {
      await userEvent.click(pushButton)
      await canvas.findByText('Toast 4', TOAST_TEXT)
      await expect(pushButton).toHaveFocus()

      await waitFor(
        () => expect(canvas.queryByText('Toast 4', TOAST_TEXT)).toBeNull(),
        REMOVAL_TIMEOUT,
      )
      await expect(pushButton).toHaveFocus()
    })

    await step(
      'A click that does not focus its button (as in Safari) leaves focus on the other toast',
      async () => {
        await userEvent.click(pushButton)
        await userEvent.click(pushButton)
        await canvas.findByText('Toast 6', TOAST_TEXT)

        await userEvent.tab()
        const toast5Button = canvas.getByRole('button', {name: 'Dismiss: Toast 5'})
        await expect(toast5Button).toHaveFocus()

        // fireEvent.click sends a click with no focus change
        fireEvent.click(canvas.getByRole('button', {name: 'Dismiss: Toast 6'}))
        await waitFor(() => expect(canvas.queryByText('Toast 6', TOAST_TEXT)).toBeNull())

        await expect(toast5Button).toHaveFocus()
        await wait(PAUSE_CHECK)
        await expect(canvas.getByText('Toast 5', TOAST_TEXT)).toBeInTheDocument()

        // Close Toast 5 so that the story ends with no toasts
        await userEvent.keyboard('{Enter}')
        await expect(pushButton).toHaveFocus()

        // Wait for the exit, so that the next step starts with no closing toast.
        // userEvent.tab() does not skip inert elements, as browsers do.
        await waitFor(() => expect(canvas.queryByText('Toast 5', TOAST_TEXT)).toBeNull())
      },
    )

    await step('A click that focuses its button returns focus to the page', async () => {
      await userEvent.click(pushButton)
      await userEvent.click(pushButton)
      await canvas.findByText('Toast 8', TOAST_TEXT)

      await userEvent.tab()
      await expect(canvas.getByRole('button', {name: 'Dismiss: Toast 7'})).toHaveFocus()

      // userEvent.click moves focus to the clicked button first, as in Chrome and Firefox
      await userEvent.click(canvas.getByRole('button', {name: 'Dismiss: Toast 8'}))

      await waitFor(() => expect(canvas.queryByText('Toast 8', TOAST_TEXT)).toBeNull())
      await expect(pushButton).toHaveFocus()

      // Focus left the Toaster, so Toast 7's timer resumes. Wait for it, so that the
      // story ends with no toasts and the a11y check does not run during a removal.
      await waitFor(
        () => expect(canvas.queryByText('Toast 7', TOAST_TEXT)).toBeNull(),
        REMOVAL_TIMEOUT,
      )
    })
  },
}

// Pushes toasts with no time limit, so that no toast closes during a check.
// Each click on "Update fixed" pushes the id 'fixed' with the title "Version 1", "Version 2", ...
function AnnouncerPusher() {
  const {push} = useToast()
  const version = useRef(0)

  return (
    <HStack gap={3}>
      <Button
        text="Push neutral"
        onClick={() =>
          push({
            title: 'Saved',
            description: 'Your changes are live',
            closable: true,
            duration: Infinity,
          })
        }
      />
      <Button
        text="Push critical"
        onClick={() =>
          push({title: 'Publish failed', tone: 'critical', closable: true, duration: Infinity})
        }
      />
      <Button
        text="Update fixed"
        onClick={() => {
          version.current += 1
          push({
            id: 'fixed',
            title: `Version ${version.current}`,
            closable: true,
            duration: Infinity,
          })
        }}
      />
    </HStack>
  )
}

const renderAnnouncerPusher = () => (
  <Toaster>
    <AnnouncerPusher />
  </Toaster>
)

// Closes every open toast with its close button, so that a story ends with no toasts
async function closeAllToasts(canvas: Parameters<NonNullable<Story['play']>>[0]['canvas']) {
  // A closing toast stays in the DOM until its exit animation ends, so click each
  // close button only one time
  const clicked = new Set<HTMLElement>()
  const nextButton = () =>
    canvas.queryAllByRole('button', {name: /^Dismiss: /}).find((button) => !clicked.has(button))

  let button = nextButton()
  while (button) {
    clicked.add(button)
    // oxlint-disable-next-line no-await-in-loop -- the clicks must run one after another
    await userEvent.click(button)
    button = nextButton()
  }
}

// Tests the hidden live regions that announce toasts to screen readers
// Runs only with Vitest, not surfaced in Storybook
export const Announcer: Story = {
  tags: ['!dev', '!autodocs'],
  render: renderAnnouncerPusher,
  play: async ({canvas, step}) => {
    const status = canvas.getByRole('status')
    const alert = canvas.getByRole('alert')

    await step('Both regions exist and are empty before the first toast', async () => {
      await expect(status).toBeEmptyDOMElement()
      await expect(alert).toBeEmptyDOMElement()
    })

    await step('A neutral toast is announced in the status region', async () => {
      await userEvent.click(canvas.getByRole('button', {name: 'Push neutral'}))

      // A period separates the title and the description, so screen readers pause
      await waitFor(() => expect(status).toHaveTextContent('Saved. Your changes are live'))
      await expect(alert).toBeEmptyDOMElement()
    })

    await step('A critical toast is announced in the alert region', async () => {
      await userEvent.click(canvas.getByRole('button', {name: 'Push critical'}))

      await waitFor(() => expect(alert).toHaveTextContent('Publish failed'))
      await expect(status).not.toHaveTextContent('Publish failed')
    })

    await step('Each of two quick pushes adds its own node', async () => {
      const before = status.children.length

      await userEvent.click(canvas.getByRole('button', {name: 'Push neutral'}))
      await userEvent.click(canvas.getByRole('button', {name: 'Push neutral'}))

      await waitFor(() => expect(status.children).toHaveLength(before + 2))
    })

    await step('An update by id replaces the node with a new node', async () => {
      const updateButton = canvas.getByRole('button', {name: 'Update fixed'})
      const findVersionNodes = () =>
        Array.from(status.children).filter((node) => node.textContent?.startsWith('Version'))

      await userEvent.click(updateButton)
      await waitFor(() => expect(status).toHaveTextContent('Version 1'))
      const firstNode = findVersionNodes()[0]

      await userEvent.click(updateButton)
      await waitFor(() => expect(status).toHaveTextContent('Version 2'))
      await expect(status).not.toHaveTextContent('Version 1')

      // A new node, not new text in the old node: only an added node is announced
      const versionNodes = findVersionNodes()
      await expect(versionNodes).toHaveLength(1)
      await expect(versionNodes[0]).not.toBe(firstNode)
    })

    await step('A dismiss removes the node, and both regions are empty again', async () => {
      await closeAllToasts(canvas)

      await waitFor(() => expect(status).toBeEmptyDOMElement())
      await expect(alert).toBeEmptyDOMElement()
    })
  },
}

// Tests that a toast with duration: Infinity does not close by itself
// Runs only with Vitest, not surfaced in Storybook
export const NoTimeLimit: Story = {
  tags: ['!dev', '!autodocs'],
  render: renderAnnouncerPusher,
  play: async ({canvas}) => {
    await userEvent.click(canvas.getByRole('button', {name: 'Push neutral'}))
    await canvas.findByText('Saved', TOAST_TEXT)

    // Move the pointer off the toasts, so that a hover pause cannot hide a failure
    await userEvent.unhover(canvas.getByText('Saved', TOAST_TEXT))
    await wait(PAUSE_CHECK)
    await expect(canvas.getByText('Saved', TOAST_TEXT)).toBeInTheDocument()

    await closeAllToasts(canvas)
    await waitFor(() => expect(canvas.queryByText('Saved', TOAST_TEXT)).toBeNull())
  },
}

// React has error boundaries only as class components
class CatchError extends Component<{children: ReactNode}, {message: string | null}> {
  state: {message: string | null} = {message: null}

  static getDerivedStateFromError(error: Error) {
    return {message: error.message}
  }

  render() {
    return this.state.message ?? this.props.children
  }
}

function UsesToastWithoutToaster() {
  useToast()
  return null
}

// Tests the error from useToast() outside a Toaster.
// React logs the caught error to the console; that is expected.
// Runs only with Vitest, not surfaced in Storybook
export const UseToastOutsideToaster: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <CatchError>
      <UsesToastWithoutToaster />
    </CatchError>
  ),
  play: async ({canvas}) => {
    await expect(await canvas.findByText(/must be called inside <Toaster>/)).toBeInTheDocument()
  },
}

// Pushes toasts for the progress bar tests. "Push timed" and "Update timed" use a long
// duration, so that no toast closes during a check.
function ProgressPusher() {
  const {push} = useToast()
  const version = useRef(0)

  return (
    <HStack gap={3}>
      <Button
        text="Push timed"
        onClick={() => push({title: 'Timed', closable: true, duration: 10000})}
      />
      <Button
        text="Push forever"
        onClick={() => push({title: 'Forever', closable: true, duration: Infinity})}
      />
      <Button
        text="Update timed"
        onClick={() => {
          version.current += 1
          push({id: 'timed', title: `Timed ${version.current}`, closable: true, duration: 10000})
        }}
      />
    </HStack>
  )
}

const findProgress = (toastTitle: HTMLElement) =>
  toastTitle
    .closest('[data-ui="Toast"]')
    ?.querySelector<HTMLElement>('[data-ui="Toast-Progress"]') ?? null

// Tests the progress bar that shows the time left before a toast closes
// Runs only with Vitest, not surfaced in Storybook
export const ProgressBar: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <Toaster>
      <ProgressPusher />
    </Toaster>
  ),
  play: async ({canvas, step}) => {
    await step('A toast with a duration has a progress bar', async () => {
      await userEvent.click(canvas.getByRole('button', {name: 'Push timed'}))
      const title = await canvas.findByText('Timed', TOAST_TEXT)

      await expect(findProgress(title)).not.toBeNull()
      await expect(findProgress(title)).toHaveAttribute('aria-hidden', 'true')
    })

    await step('A toast with no time limit has no progress bar', async () => {
      await userEvent.click(canvas.getByRole('button', {name: 'Push forever'}))
      const title = await canvas.findByText('Forever', TOAST_TEXT)

      await expect(findProgress(title)).toBeNull()
    })

    await step('The progress bar pauses while the pointer is over the toasts', async () => {
      const title = canvas.getByText('Timed', TOAST_TEXT)
      const progress = findProgress(title)!

      await userEvent.hover(title)
      await waitFor(() => expect(getComputedStyle(progress).animationPlayState).toBe('paused'))

      await userEvent.unhover(title)
      await waitFor(() => expect(getComputedStyle(progress).animationPlayState).toBe('running'))
    })

    await step('An update by id restarts the progress bar with a new element', async () => {
      const updateButton = canvas.getByRole('button', {name: 'Update timed'})

      await userEvent.click(updateButton)
      const firstProgress = findProgress(await canvas.findByText('Timed 1', TOAST_TEXT))
      await expect(firstProgress).not.toBeNull()

      await userEvent.click(updateButton)
      const secondProgress = findProgress(await canvas.findByText('Timed 2', TOAST_TEXT))
      await expect(secondProgress).not.toBeNull()
      await expect(secondProgress).not.toBe(firstProgress)
    })

    // Close each toast once, and wait for its exit, so that the story ends with no toasts
    for (const name of ['Dismiss: Timed', 'Dismiss: Forever', 'Dismiss: Timed 2']) {
      // oxlint-disable-next-line no-await-in-loop -- each close starts an exit animation
      await userEvent.click(canvas.getByRole('button', {name}))
    }
    await waitFor(() =>
      expect(canvas.queryAllByText(/^(Timed|Forever)/, TOAST_TEXT)).toHaveLength(0),
    )
  },
}

const findItem = (title: HTMLElement) => title.closest('li')

// Tests the exit animation: a closed toast stays in the DOM until its exit ends
// Runs only with Vitest, not surfaced in Storybook
export const ExitAnimation: Story = {
  tags: ['!dev', '!autodocs'],
  render: renderAnnouncerPusher,
  play: async ({canvas, step}) => {
    await step('A closed toast is marked closing and inert, then removed', async () => {
      await userEvent.click(canvas.getByRole('button', {name: 'Push neutral'}))
      const item = findItem(await canvas.findByText('Saved', TOAST_TEXT))
      await wait(PAUSE_CHECK) // let the entry animation end

      await userEvent.click(canvas.getByRole('button', {name: 'Dismiss: Saved'}))

      await expect(item).toHaveAttribute('data-closing')
      await expect(item).toHaveAttribute('inert')
      await waitFor(() => expect(item).not.toBeInTheDocument())
    })

    await step('A toast closed during its entry animation is still removed', async () => {
      await userEvent.click(canvas.getByRole('button', {name: 'Push critical'}))
      const item = findItem(await canvas.findByText('Publish failed', TOAST_TEXT))

      // Close at once, while the entry animation still runs
      await userEvent.click(canvas.getByRole('button', {name: 'Dismiss: Publish failed'}))

      await waitFor(() => expect(item).not.toBeInTheDocument())
    })

    await step('An update by id during the exit keeps the toast', async () => {
      const updateButton = canvas.getByRole('button', {name: 'Update fixed'})

      await userEvent.click(updateButton)
      const title = await canvas.findByText(/^Version \d+$/, TOAST_TEXT)
      await wait(PAUSE_CHECK) // let the entry animation end

      await userEvent.click(canvas.getByRole('button', {name: `Dismiss: ${title.textContent}`}))
      await expect(findItem(title)).toHaveAttribute('data-closing')

      // Push the same id again, during the exit
      await userEvent.click(updateButton)
      const updatedTitle = await canvas.findByText(/^Version \d+$/, TOAST_TEXT)
      const item = findItem(updatedTitle)

      await waitFor(() => expect(item).not.toHaveAttribute('data-closing'))
      await wait(PAUSE_CHECK) // longer than the exit animation
      await expect(item).toBeInTheDocument()

      await closeAllToasts(canvas)
      await waitFor(() => expect(item).not.toBeInTheDocument())
    })
  },
}
