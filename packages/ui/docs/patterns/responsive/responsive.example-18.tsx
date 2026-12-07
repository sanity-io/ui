import { Heading } from '@sanity/ui'

export function Example() {
  return (
    <>
      <Heading as="h1" size={[1, undefined, undefined, 3]} />
      {/* size 1 on mobile, size 3 on 900px+ */}
    </>
  )
}
