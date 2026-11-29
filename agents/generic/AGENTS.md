# AGENTS.md

## FrontUI Web

Use FrontUI Web for web UI/UX and web frontend security audits. Web only; not for native mobile.

Default mode: ASK FIRST, then change code.

Workflow:
1. Discover the project. Do not assume.
2. Ask at most 4 short questions only if unknown (product, audience, mood, brand, theme).
3. Propose a design direction and wait for approval.
4. Implement small edits after approval.
5. Verify with contrast, gradient, slop lint, and project checks.
6. Audit on request or final step; ask before fixes.

Hard rules:
- Zero emoji in UI.
- No default purple/indigo gradients.
- One shape language, 4/8 spacing, modular type, one icon family.
- WCAG AA contrast; semantic colors separate.
- Respect `prefers-reduced-motion`.

Scripts are in `skills/frontui-web/scripts/`. References are in `skills/frontui-web/references/`.

For full instructions, read `agents/generic/frontui-web.prompt.md`.