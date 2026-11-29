# When to read this: before choosing fonts, defining a type scale, or writing headings.

# Typography

## Make a deliberate decision

Do not use Inter/Roboto/system-default on everything by default. Pair a display face with a readable text face, or choose one strong family with clear weight contrast.

## Pairing patterns

- Display serif + humanist sans (editorial).
- Geometric sans + mono for data (technical).
- Grotesque + grotesque with weight contrast (modern).
- Slab + neutral sans (industrial).

## Type scale (modular, 1.25 ratio)

```css
:root {
  --text-xs: 0.75rem;   /* 12 */
  --text-sm: 0.875rem;  /* 14 */
  --text-base: 1rem;    /* 16 */
  --text-lg: 1.125rem;  /* 18 */
  --text-xl: 1.375rem;  /* 22 */
  --text-2xl: 1.75rem;  /* 28 */
  --text-3xl: 2.25rem;  /* 36 */
  --text-4xl: 3rem;     /* 48 */
}
```

## Rules

- Body text 16px minimum; line-height 1.5-1.7.
- Headings tighter line-height 1.1-1.25.
- Max line length 65-75ch.
- Use weight and size for hierarchy, not color alone.
- Never use gradient text on every heading. If used once, ensure contrast passes.
- Keep at most 2 families; load only needed weights.
- Use `font-display: swap` for web fonts.