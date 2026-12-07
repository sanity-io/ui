declare const TOMBSTONE: unique symbol

/**
 * The type of an export that was moved or removed. Every use that TypeScript checks against it
 * fails with `Message` in the error. Type exports are declared as `Tombstone<'…'> & {}`, so that
 * errors print `Tombstone<"…">` instead of the export's own name.
 *
 * @internal
 */
export type Tombstone<Message extends string> = {readonly [TOMBSTONE]: Message}

/**
 * A stand-in for a moved or removed component or hook that throws `message` when it is rendered
 * or called, for code that is not type checked.
 *
 * @internal
 */
export function tombstone<const Message extends string>(message: Message): Tombstone<Message> {
  // The brand only exists at the type level.
  // oxlint-disable-next-line no-unsafe-type-assertion
  return function () {
    throw new Error(message)
  } as unknown as Tombstone<Message>
}
