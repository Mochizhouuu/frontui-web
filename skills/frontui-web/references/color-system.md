# When to read this: before choosing colors, defining tokens, or reviewing contrast.

# Color system

## Principles

- Never default to purple, green, or blue. Make a deliberate choice from the product domain, audience, and mood.
- Use design tokens (CSS custom properties) for light and dark mode.
- Keep semantic colors (success/warn/danger/info) separate from brand colors.
- Check WCAG AA contrast for every text/background pair: 4.5:1 normal text, 3:1 large text and UI components. Fix failures.

## Palette workflow

1. Pick 1 base hue (0-360) from mood/domain, not from a default.
2. Pick 1 neutral family, tinted toward the base hue (not pure gray).
3. Add at most 1 accent hue, analogous or a controlled complement used only for emphasis.
4. Define semantic colors separately (success, warning, danger, info).
5. Generate light and dark tokens with `node scripts/palette-gen.mjs --hue <h>`.
6. Validate with `node scripts/contrast-check.mjs <tokens.css>`.

## Token naming

```css
:root {
  --color-bg: ...;
  --color-surface: ...;
  --color-surface-2: ...;
  --color-border: ...;
  --color-text: ...;
  --color-text-muted: ...;
  --color-brand: ...;
  --color-brand-strong: ...;
  --color-accent: ...;
  --color-success: ...;
  --color-warning: ...;
  --color-danger: ...;
  --color-info: ...;
}
[data-theme="dark"] { /* override the same tokens */ }
```

## Gradients

- Only analogous hues (max ~30-40 degrees apart) with small lightness steps.
- Never clash complementary hues in a gradient.
- Avoid gradients on text; if used, ensure contrast still passes.
- Run `node scripts/gradient-check.mjs <file>` to flag clashing gradients.

## Contrast rules

- Normal text: at least 4.5:1.
- Large text (24px+ or 19px+ bold): at least 3:1.
- UI components and graphics: at least 3:1.
- Never use color as the only signal; pair with text, icon, or shape.
- The contrast checker exits non-zero on failure.