# When to read this: before building or reviewing any interactive component.

# Components and states

Every interactive component must implement these states. Missing states are a defect.

## Required states

- **Default**: resting appearance.
- **Hover**: pointer feedback (not on touch).
- **Focus-visible**: clear keyboard ring, never `outline: none` without replacement.
- **Active**: pressed feedback.
- **Disabled**: visibly muted, `aria-disabled`, not focusable if truly disabled.
- **Loading**: spinner or skeleton that reflects real loading, with `aria-busy`.
- **Empty**: real empty-state copy and a next action.
- **Error**: human-readable message, not a code, with recovery.
- **Success**: confirmation that is specific.

## Component checklist

- Button: label, icon (single family), all states, min 44px target.
- Input: visible `<label>`, help text, error text linked via `aria-describedby`.
- Select/combobox: keyboard operable, focus management.
- Modal: focus trap, Esc closes, `aria-modal`, return focus.
- Toast: `role="status"` or `alert`, auto-dismiss with pause on hover.
- Card: not a repeated rounded-2xl + shadow-lg grid; vary density.
- Nav: semantic `<nav>`, current page indicated by more than color.

## Copy

Write real product copy. No lorem ipsum. No fake stats or testimonials. Empty and error states must help the user recover.