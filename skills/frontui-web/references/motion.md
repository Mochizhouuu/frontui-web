# When to read this: before adding animation or transitions.

# Motion

## Tokens

```css
:root {
  --duration-fast: 120ms;
  --duration-base: 200ms;
  --duration-slow: 320ms;
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --ease-emphasized: cubic-bezier(0.2, 0, 0, 1.2);
}
```

## Rules

- Respect `prefers-reduced-motion`: disable non-essential motion.
- Motion must be purposeful: state change, spatial continuity, or feedback.
- Never animate everything. Page-load and scroll motion stays subtle.
- Hover, focus-visible, active, disabled, loading, empty, error, success states are required for every interactive component.
- Keep durations short. Use transform/opacity; avoid layout thrash.
- No parallax overload, no infinite decorative float, no fake loading skeletons as decoration.