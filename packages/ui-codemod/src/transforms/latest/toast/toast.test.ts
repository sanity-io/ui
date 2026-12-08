import {expect} from 'vitest'

import {defineCrossFileTest, defineInlineTest} from '../../../utils/testUtils'
import transform from './toast'

defineInlineTest(
  transform,
  {fromPackage: '@legacy/ui', toPackage: '@sanity/ui'},
  `
import {ToastProvider, useToast, Button} from '@legacy/ui'

<ToastProvider><App /></ToastProvider>
  `,
  `
import { Button } from '@legacy/ui';

import { useToast, Toaster } from "@sanity/ui";

<Toaster><App /></Toaster>
  `,
  'moves the toast imports to toPackage, and leaves other imports',
)

defineInlineTest(
  transform,
  {},
  `
import {ToastProvider} from '@sanity/ui'

export function Root() {
  return (
    <ToastProvider padding={4} paddingX={2} paddingY={3} gap={3} zOffset={100}>
      <App />
    </ToastProvider>
  )
}
  `,
  `
import {Toaster} from '@sanity/ui'

export function Root() {
  return (
    <Toaster>
      <App />
    </Toaster>
  );
}
  `,
  'replaces ToastProvider with Toaster, and removes the layout props',
)

defineInlineTest(
  transform,
  {},
  `
import {type ToastProviderProps} from '@sanity/ui'

const props: ToastProviderProps = {children: null}
  `,
  `
// UI-CODEMOD TODO: Consider renaming ToastProviderProps to ToasterProps
import { type ToasterProps as ToastProviderProps } from '@sanity/ui';

const props: ToastProviderProps = {children: null}
  `,
  'renames the imported ToastProviderProps to ToasterProps, and keeps the local name',
)

defineInlineTest(
  transform,
  {},
  `
import {useToast} from '@sanity/ui'

function Component() {
  const toast = useToast()
  toast.push({title: 'A', status: 'error'})
  toast.push({title: 'B', status: 'warning'})
  toast.push({title: 'C', status: 'success'})
  toast.push({title: 'D', status: 'info'})
}
  `,
  `
import {useToast} from '@sanity/ui'

function Component() {
  const toast = useToast()
  toast.push({title: 'A', tone: "critical"})
  toast.push({title: 'B', tone: "caution"})
  toast.push({title: 'C', tone: "positive"})
  toast.push({title: 'D', tone: "neutral"})
}
  `,
  'maps each status to its tone',
)

defineInlineTest(
  transform,
  {},
  `
import {useToast} from '@sanity/ui'

function Component({status}) {
  const toast = useToast()
  toast.push({title: 'A', status: status})
}
  `,
  `
import {useToast} from '@sanity/ui'

function Component({status}) {
  const toast = useToast()
  // UI-CODEMOD TODO: The toast \`status\` below was renamed to \`tone\`, but its value could not be mapped. Map error → critical, warning → caution, success → positive, info → neutral.
  toast.push({title: 'A', tone: status});
}
  `,
  'renames a dynamic status to tone, and warns',
)

defineInlineTest(
  transform,
  {},
  `
import {useToast} from '@sanity/ui'

function Component({status}) {
  const toast = useToast()
  toast.push({title: 'A', status})
}
  `,
  `
import {useToast} from '@sanity/ui'

function Component({status}) {
  const toast = useToast()
  // UI-CODEMOD TODO: The toast \`status\` below was renamed to \`tone\`, but its value could not be mapped. Map error → critical, warning → caution, success → positive, info → neutral.
  toast.push({title: 'A', tone: status});
}
  `,
  'expands a shorthand status to tone, and warns',
)

defineInlineTest(
  transform,
  {},
  `
import {useToast} from '@sanity/ui'

function Component() {
  const {push} = useToast()
  push({title: 'Saved', status: 'success'})
}
  `,
  `
import {useToast} from '@sanity/ui'

function Component() {
  const {push} = useToast()
  push({title: 'Saved', tone: "positive"})
}
  `,
  'transforms push from a destructured useToast()',
)

defineInlineTest(
  transform,
  {},
  `
import {useToast} from '@sanity/ui'

function Component() {
  const {push: showToast} = useToast()
  showToast({title: 'Saved', status: 'success'})
}
  `,
  `
import {useToast} from '@sanity/ui'

function Component() {
  const {push: showToast} = useToast()
  showToast({title: 'Saved', tone: "positive"})
}
  `,
  'transforms a renamed push',
)

defineInlineTest(
  transform,
  {},
  `
import {useToast} from '@sanity/ui'

function Component() {
  const toast = useToast()
  return <Button onClick={() => toast.push({title: 'Saved', status: 'success'})} />
}
  `,
  `
import {useToast} from '@sanity/ui'

function Component() {
  const toast = useToast()
  return <Button onClick={() => toast.push({title: 'Saved', tone: "positive"})} />;
}
  `,
  'transforms push inside an event handler',
)

defineInlineTest(
  transform,
  {},
  `
import {useToast} from '@sanity/ui'

function Component() {
  const toast = useToast()
  toast.push({title: <strong>Saved</strong>, description: <>Done</>})
}
  `,
  `
import {useToast} from '@sanity/ui'

function Component() {
  const toast = useToast()
  // UI-CODEMOD TODO: The toast \`description\` below must be a string in v5.
  // UI-CODEMOD TODO: The toast \`title\` below must be a string in v5.
  toast.push({title: <strong>Saved</strong>, description: <>Done</>});
}
  `,
  'warns for JSX in title and description',
)

defineInlineTest(
  transform,
  {},
  `
import {useToast} from '@sanity/ui'

function Component({name}) {
  const toast = useToast()
  toast.push({title: t('saved'), description: \`Saved \${name}\`})
}
  `,
  '',
  'does not warn for title and description values that are not JSX',
)

defineInlineTest(
  transform,
  {},
  `
import {useToast} from '@sanity/ui'

function Component() {
  const toast = useToast()
  toast.push({description: 'Saved'})
}
  `,
  `
import {useToast} from '@sanity/ui'

function Component() {
  const toast = useToast()
  // UI-CODEMOD TODO: The toast below has no \`title\`. v5 requires a string \`title\`.
  toast.push({description: 'Saved'});
}
  `,
  'warns for a missing title',
)

defineInlineTest(
  transform,
  {},
  `
import {useToast} from '@sanity/ui'

function Component() {
  const toast = useToast()
  toast.push({id: 'upload', title: 'Done', duration: 0.01})
}
  `,
  `
import {useToast} from '@sanity/ui'

function Component() {
  const toast = useToast()
  // UI-CODEMOD TODO: The toast below uses \`duration: 0.01\` to close a toast at once. v5 has no programmatic dismiss.
  toast.push({id: 'upload', title: 'Done', duration: 0.01});
}
  `,
  'warns for duration: 0.01',
)

defineInlineTest(
  transform,
  {},
  `
import {useToast} from '@sanity/ui'

function Component({params}) {
  const toast = useToast()
  toast.push({...params, status: 'error'})
}
  `,
  `
import {useToast} from '@sanity/ui'

function Component({params}) {
  const toast = useToast()
  // UI-CODEMOD TODO: The push() argument below uses a spread. v5 renames \`status\` to \`tone\` (error → critical, warning → caution, success → positive, info → neutral), and \`title\` and \`description\` must be strings.
  toast.push({...params, tone: "critical"});
}
  `,
  'maps status and warns for a spread',
)

defineInlineTest(
  transform,
  {},
  `
import {useToast} from '@sanity/ui'

function Component({params}) {
  const toast = useToast()
  toast.push(params)
}
  `,
  `
import {useToast} from '@sanity/ui'

function Component({params}) {
  const toast = useToast()
  // UI-CODEMOD TODO: The push() argument below could not be checked automatically. v5 renames \`status\` to \`tone\` (error → critical, warning → caution, success → positive, info → neutral), and \`title\` and \`description\` must be strings.
  toast.push(params);
}
  `,
  'warns when the push() argument is not an object literal',
)

defineInlineTest(
  transform,
  {},
  `
import {useToast} from '@sanity/ui'

function Component() {
  const toast = useToast()
  console.log(toast.version)
}
  `,
  `
import {useToast} from '@sanity/ui'

function Component() {
  const toast = useToast()
  // UI-CODEMOD TODO: useToast().version does not exist in v5.
  console.log(toast.version);
}
  `,
  'warns for useToast().version',
)

defineInlineTest(
  transform,
  {},
  `
import {Toast, type ToastProps} from '@sanity/ui'

export function Custom(props: ToastProps) {
  return <Toast {...props} />
}
  `,
  `
// UI-CODEMOD TODO: ToastProps is not exported in v5. Use ToastParams for push() arguments.
import { Toast, type ToastProps } from '@sanity/ui';

export function Custom(props: ToastProps) {
  return (
    // UI-CODEMOD TODO: Toast is not exported in v5. Show toasts with push() from useToast(), inside a <Toaster>, instead.
    <Toast {...props} />
  );
}
  `,
  'warns for the Toast component and ToastProps',
)

defineInlineTest(
  transform,
  {},
  `
import {useToast} from './my-toast'

function Component() {
  const toast = useToast()
  toast.push({title: 'A', status: 'error'})
}
  `,
  '',
  'does not transform a useToast from another module',
)

defineInlineTest(
  transform,
  {},
  `
import {ToastProvider} from '@sanity/ui'
import {styled} from 'styled-components'

const StyledToastProvider = styled(ToastProvider)\`\`

export function Root() {
  return <StyledToastProvider padding={4}><App /></StyledToastProvider>
}
  `,
  `
import {Toaster} from '@sanity/ui'
import {styled} from 'styled-components'

const StyledToastProvider = styled(Toaster)\`\`

export function Root() {
  return <StyledToastProvider><App /></StyledToastProvider>;
}
  `,
  'replaces ToastProvider in a styled wrapper, and removes the layout props from it',
)

defineInlineTest(
  transform,
  {fromPackage: '@legacy/ui', toPackage: '@sanity/ui'},
  `
import {type ToastProviderProps as P, Button} from '@legacy/ui'

const props: P = {children: null}
  `,
  `
import { Button } from '@legacy/ui';

import { type ToasterProps as P } from "@sanity/ui";

const props: P = {children: null}
  `,
  'moves an aliased ToastProviderProps import to toPackage, and renames it',
)

defineInlineTest(
  transform,
  {},
  `
import {type ToastProviderProps} from '@sanity/ui'

const map = {ToastProviderProps: 1}
const value = map.ToastProviderProps
type Local = ToastProviderProps
interface Mine extends ToastProviderProps {}
  `,
  `
// UI-CODEMOD TODO: Consider renaming ToastProviderProps to ToasterProps
import { type ToasterProps as ToastProviderProps } from '@sanity/ui';

const map = {ToastProviderProps: 1}
const value = map.ToastProviderProps
type Local = ToastProviderProps
interface Mine extends ToastProviderProps {}
  `,
  'does not rename identifiers in the file when it renames ToastProviderProps',
)

defineInlineTest(
  transform,
  {},
  `
import {useToast} from '@sanity/ui'

function Component() {
  const toast = useToast()
  const {push} = toast
  push({title: 'A', status: 'error'})
}
  `,
  `
import {useToast} from '@sanity/ui'

function Component() {
  const toast = useToast()
  const {push} = toast
  push({title: 'A', tone: "critical"})
}
  `,
  'transforms push destructured from a useToast() result variable',
)

defineInlineTest(
  transform,
  {},
  `
import {useToast} from '@sanity/ui'

function Component() {
  const {push} = useToast()
  function addItem(push) {
    push({status: 'draft'})
  }
  push({title: 'Saved', status: 'success'})
}
  `,
  `
import {useToast} from '@sanity/ui'

function Component() {
  const {push} = useToast()
  function addItem(push) {
    push({status: 'draft'})
  }
  push({title: 'Saved', tone: "positive"})
}
  `,
  'does not transform a push that shadows the toast push',
)

defineInlineTest(
  transform,
  {},
  `
import {useToast} from '@sanity/ui'

function Component() {
  const toast = useToast()
  const handle = (toast) => toast.push({status: 'draft'})
  toast.push({title: 'Saved', status: 'success'})
}
  `,
  `
import {useToast} from '@sanity/ui'

function Component() {
  const toast = useToast()
  const handle = (toast) => toast.push({status: 'draft'})
  toast.push({title: 'Saved', tone: "positive"})
}
  `,
  'does not transform a variable that shadows the useToast() result',
)

defineCrossFileTest(
  transform,
  {},
  `
    import {ToastProvider} from '@sanity/ui'

    export const RootToaster = styled(ToastProvider)(({theme}) => ({}))
  `,
  `
    import {RootToaster} from './Component.styled'

    export function Root() {
      return <RootToaster padding={4} zOffset={10} />
    }
  `,
  (output) => {
    expect(output.replace(/\s+/g, ' ')).toContain('<RootToaster />')
  },
  'removes the layout props from imported styled ToastProvider wrappers',
)

defineCrossFileTest(
  transform,
  {},
  `
    import {ToastProvider} from '@sanity/ui'

    export const RootToaster = styled(ToastProvider)(({theme}) => ({}))
  `,
  `
    import {ToastProvider} from 'another-package'
    import {RootToaster} from './Component.styled'

    export function Root() {
      return (
        <>
          <RootToaster padding={4} />
          <ToastProvider padding={4} />
        </>
      )
    }
  `,
  (output) => {
    expect(output.replace(/\s+/g, ' ')).toContain('<RootToaster />')
    expect(output).toContain('<ToastProvider padding={4} />')
  },
  'does not transform an unrelated ToastProvider from another package',
)

defineCrossFileTest(
  transform,
  {},
  `
    import {ToastProvider} from '@sanity/ui'

    export const RootToaster = styled(ToastProvider)(({theme}) => ({}))
  `,
  `
    import {RootToaster} from './index'

    export function Root() {
      return <RootToaster padding={4} />
    }
  `,
  (output) => {
    expect(output.replace(/\s+/g, ' ')).toContain('<RootToaster />')
  },
  'transforms styled ToastProvider wrappers imported through barrel re-exports',
  {
    extraFiles: {
      'index.ts': `export {RootToaster} from './Component.styled'`,
    },
  },
)

defineInlineTest(
  transform,
  {},
  `
import {type ToastProviderProps} from '@sanity/ui'

export type {ToastProviderProps}
export type Wrapped = ToastProviderProps
  `,
  `
// UI-CODEMOD TODO: Consider renaming ToastProviderProps to ToasterProps
import { type ToasterProps as ToastProviderProps } from '@sanity/ui';

export type {ToastProviderProps}
export type Wrapped = ToastProviderProps
  `,
  'keeps a re-export of ToastProviderProps valid',
)

defineInlineTest(
  transform,
  {},
  `
import {type ToastProviderProps} from '@sanity/ui'

type Outer = ToastProviderProps
function wrap<ToastProviderProps>(props: ToastProviderProps): ToastProviderProps {
  return props
}
  `,
  `
// UI-CODEMOD TODO: Consider renaming ToastProviderProps to ToasterProps
import { type ToasterProps as ToastProviderProps } from '@sanity/ui';

type Outer = ToastProviderProps
function wrap<ToastProviderProps>(props: ToastProviderProps): ToastProviderProps {
  return props
}
  `,
  'does not change a type parameter that shadows ToastProviderProps',
)

defineInlineTest(
  transform,
  {fromPackage: '@legacy/ui', toPackage: '@sanity/ui'},
  `
// license comment
import type {ToastProviderProps, ButtonProps} from '@legacy/ui'

const props: ToastProviderProps = {children: null}
  `,
  `
// license comment
import type { ButtonProps } from '@legacy/ui';

// UI-CODEMOD TODO: Consider renaming ToastProviderProps to ToasterProps
import type { ToasterProps as ToastProviderProps } from "@sanity/ui";

const props: ToastProviderProps = {children: null}
  `,
  'moves ToastProviderProps to toPackage, and puts the TODO on the new import',
)
