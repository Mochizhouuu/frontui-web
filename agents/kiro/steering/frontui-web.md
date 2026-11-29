# FrontUI Web (Kiro steering)

Use this steering for any web UI/UX task and any web frontend security audit. Web only; not for native mobile.

## Workflow

Default mode: ASK FIRST, then change code.

1. Discover the project (framework, styling, tokens). Do not assume.
2. Ask at most 4 short questions only if product/audience/mood/brand/theme are unknown.
3. Propose a short design direction and wait for approval.
4. Implement small, reviewable edits after approval.
5. Verify with contrast, gradient, slop lint, and project lint/build/test.
6. Audit on request or as final step; ask before fixes.

## Hard rules

- Zero emoji in UI by default.
- Never default to purple/indigo/violet-to-blue gradients or neon glow.
- One shape language, 4/8 spacing, modular type scale, one icon family.
- Keep semantic colors separate from brand colors; WCAG AA contrast.
- Respect `prefers-reduced-motion`.
- No fake data, no lorem ipsum, no invented dependencies.

## Scripts

- `node skills/frontui-web/scripts/contrast-check.mjs <tokens>`
- `node skills/frontui-web/scripts/palette-gen.mjs --hue <h>`
- `node skills/frontui-web/scripts/gradient-check.mjs <path>`
- `node skills/frontui-web/scripts/slop-lint.mjs <path> --json`
- `node skills/frontui-web/scripts/vuln-scan.mjs <path> --json`

Read `skills/frontui-web/SKILL.md` and the relevant reference in `skills/frontui-web/references/` for details.