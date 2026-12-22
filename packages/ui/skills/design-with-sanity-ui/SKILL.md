---
name: design-with-sanity-ui
description: Design screens and flows the Sanity UI way, and find the docs behind each principle. Use it when the user asks what a Sanity UI design should look like, which pattern to start from, or whether a design is on-system. For setup, build errors, or porting v3 code, use `build-with-sanity-ui`.
---

# Design with Sanity UI

How to think about a Sanity UI design, and where the rules are. The docs are in `node_modules/@sanity/ui/docs/`.

## Principles

- **Use the least that does the job.** The system gives a short set of spacing steps, tones, elevations, and type sizes. Stay inside it.
- **Treat a missing option as a decision.** If a component doesn't offer it, take the nearest value or a different component. Don't override.
- **Put meaning before looks.** A heading level marks structure. A tone marks a state. Space marks a group.
- **Design for everyone from the start.** WCAG 2.2 AA is the floor.

## Design a screen

1. **Name the task and the state.** Copy and layout follow from them.
2. **Start from a pattern.** `docs/patterns/`
3. **Pick components by job.** Each component's doc says when to use it.
4. **Set the structure.** Regions, headings, reading order. `docs/foundations/semantics/`
5. **Group with space.** Add borders or backgrounds only for emphasis. `docs/foundations/spacing-guidelines/`
6. **Set hierarchy with type.** Use few sizes. Try weight and space first. `docs/foundations/typography-guidelines/`
7. **Add color last.** Use a tone only for meaning, and pair it with an icon or words. `docs/foundations/color-guidelines/`
8. **Raise only what floats.** Use the lowest elevation that works. `docs/foundations/elevation-guidelines/`
9. **Write the copy for every state.** Empty, loading, error, success. `docs/foundations/content-guidelines/`
10. **Check it small and by keyboard.** 320px, keyboard only, dark mode. `docs/patterns/responsive/`

## Where the detail is

| Question                        | Doc                                                               |
| ------------------------------- | ----------------------------------------------------------------- |
| Page layout                     | `patterns/layouts/`                                               |
| Navigation                      | `patterns/navigation/`                                            |
| Forms                           | `patterns/forms/`                                                 |
| Confirming a destructive action | `patterns/confirmation-dialogs/`                                  |
| Error and status wording        | `patterns/error-messaging/`, `patterns/messaging/`                |
| Small screens                   | `patterns/responsive/`                                            |
| Which component                 | `components/<id>/`, listed in `index.dsds.yaml`                   |
| Spacing                         | `foundations/spacing-guidelines/`                                 |
| Type                            | `foundations/typography-guidelines/`                              |
| Color and tone                  | `foundations/color-guidelines/`                                   |
| Elevation                       | `foundations/elevation-guidelines/`                               |
| Copy                            | `foundations/content-guidelines/`                                 |
| Accessibility                   | `foundations/accessibility-guidelines/`, `foundations/semantics/` |
| Icons                           | `icons.dsds.yaml`                                                 |
| Token values                    | `tokens/`                                                         |
