# When to read this: before choosing borders, radii, shadows, spacing, or icons.

# Shape and layout language

## Pick ONE shape language per project

Choose one and apply it through tokens:

- **Sharp**: `--radius-sm: 2px; --radius-md: 4px; --radius-lg: 6px;` border-forward, minimal shadow.
- **Softly rounded**: `--radius-sm: 6px; --radius-md: 10px; --radius-lg: 16px;` balanced.
- **Pill**: `--radius-sm: 999px; --radius-md: 999px; --radius-lg: 999px;` only for chips, tags, and buttons, not cards.
- **Mixed with rules**: define which components are sharp vs rounded and document it; never mix randomly.

Never use `rounded-2xl` + `shadow-lg` on every card. Prefer borders and spacing for separation.

## Tokens

```css
:root {
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 16px;
  --border-width: 1px;
  --shadow-sm: 0 1px 2px rgb(0 0 0 / 0.06);
  --shadow-md: 0 4px 12px rgb(0 0 0 / 0.08);
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
}
```

## Spacing

- Use a 4/8-based scale. No arbitrary magic numbers.
- Layout rhythm: 8px base, 16px component padding, 24-32px section gaps.
- Keep consistent alignment. Use a 12-column grid on desktop, 4-column on mobile.

## Icons

- One family only: Lucide, Phosphor, Tabler, or inline SVG.
- Consistent size (20px or 24px) and stroke width (1.75).
- No emoji as icons or decoration.
- Icons must convey meaning or be paired with a label.

## Responsive

- Mobile-first from 320px up.
- Touch targets at least 44x44px.
- No horizontal scroll at any breakpoint.
- Test at 320, 375, 768, 1024, 1440.