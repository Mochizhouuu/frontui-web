# When to read this: before any accessibility review or when building forms, modals, or navigation.

# Accessibility baseline

## Required

- Semantic HTML: `<button>`, `<a>`, `<nav>`, `<main>`, `<label>`.
- Visible focus ring on every interactive element. Never remove without replacement.
- Full keyboard navigation; logical tab order; no traps except intentional modals.
- `aria-*` only when native semantics are insufficient.
- Alt text for meaningful images; empty alt for decorative.
- A `<label>` for every input; error text linked via `aria-describedby`.
- Color is not the only signal; pair with text, icon, or shape.
- Respect `prefers-reduced-motion`.
- WCAG AA contrast: 4.5:1 text, 3:1 UI.

## Test

- Tab through the whole page.
- Zoom to 200% and 320px width; no loss of content.
- Run a screen reader pass on forms and modals.
- Check focus returns after modal close.

## Common failures

- `outline: none` with no replacement.
- Placeholder used as label.
- Icon-only button with no accessible name.
- Modal without focus trap or Esc.
- Color-only status indicators.