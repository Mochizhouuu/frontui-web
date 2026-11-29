# FrontUI Web

A skill package for AI coding agents that makes web project UI/UX **tidy**, **alive**, and **anti-AI-slop**, and audits the frontend for common vulnerabilities.

Scope: web projects only (HTML/CSS/JS, React, Vue, Svelte, Next.js, Nuxt, Astro, Vite, Tailwind, static sites, Cloudflare Pages/Workers frontends). Not for native mobile.

## Install

Run once per project or globally. The installer auto-detects Opencode, Claude Code, Kiro, and generic `AGENTS.md` setups.

```bash
# Interactive / auto-detect (asks which targets to install)
npx frontui-web install

# Specific target, project or global
npx frontui-web install --target opencode --global
npx frontui-web install --target claude-code --project
npx frontui-web install --target kiro --project
npx frontui-web install --target generic --project

# All detected targets
npx frontui-web install --target all

# Preview without writing, then force overwrite of conflicts
npx frontui-web install --target opencode --dry-run
npx frontui-web install --target opencode --force
```

Global install for offline use:

```bash
npm i -g frontui-web
frontui-web install --target all
```

Uninstall and verify:

```bash
npx frontui-web uninstall --target opencode
npx frontui-web doctor
npx frontui-web list
```

## CLI

```
frontui-web install    [--target <name|all>] [--project|--global] [--dry-run] [--force]
frontui-web uninstall  --target <name>
frontui-web doctor
frontui-web list
frontui-web palette    [--hue <0-360>] [--json]
frontui-web lint       [path] [--json]
frontui-web audit      [path] [--json]
```

All commands support `--help`. Scripts exit non-zero on failure and support `--json` for machine-readable output.

## How to call it in each agent

### Opencode

- Subagent: `@frontui-web` (defined in `.opencode/agents/frontui-web.md` or `~/.config/opencode/agents/frontui-web.md`).
- Slash commands: `/frontui-web`, `/frontui-audit`, `/frontui-palette` (defined in `.opencode/commands/` or `~/.config/opencode/commands/`).
- Example: `@frontui-web redesign the pricing page` or `/frontui-audit src/`.

### Claude Code

- Skill auto-triggers from `.claude/skills/frontui-web/SKILL.md` (or `~/.claude/skills/`).
- Slash commands: `/frontui-web`, `/frontui-audit`, `/frontui-palette` (in `.claude/commands/` or `~/.claude/commands/`).

### Kiro

- Steering file in `.kiro/steering/frontui-web.md` (or `~/.kiro/steering/`).
- Loaded automatically when Kiro reads steering; you can also say "use the FrontUI Web steering".

### Generic

- `AGENTS.md` entry (created or safely appended) plus `agents/generic/frontui-web.prompt.md` you can paste as a system prompt.

## What it does

1. **Discover** the project (framework, styling, existing tokens).
2. **Brief** with at most 4 short questions only if unknown (product, audience, mood, brand colors, light/dark).
3. **Propose** a design direction (palette, shape language, type pairing, motion level) and wait for approval.
4. **Implement** small, reviewable edits after approval.
5. **Verify** with the contrast validator, gradient checker, slop linter, and the project lint/build/test.
6. **Audit** (on request or as final step) with the vulnerability checklist and `vuln-scan.mjs`, then ask before applying fixes.

Explicit modes: `design`, `audit`, `palette`, `lint`.

## Scripts (Node 18+, zero dependencies)

```bash
node skills/frontui-web/scripts/contrast-check.mjs skills/frontui-web/templates/tokens.css
node skills/frontui-web/scripts/palette-gen.mjs --hue 28
node skills/frontui-web/scripts/gradient-check.mjs styles.css
node skills/frontui-web/scripts/slop-lint.mjs src/
node skills/frontui-web/scripts/vuln-scan.mjs src/ --json
```

## Tests

```bash
npm test
npm run pack:dry
```

## Assumptions / unverified items

- Opencode agent frontmatter: `description`, `mode`, `model`, `permissions`, `steps`, `color`, `hidden`, `disabled` (V2 docs; legacy fields avoided).
- Opencode command frontmatter: `description`, `agent`, `model`, `subagent`; body is the prompt; `$ARGUMENTS` and `$1..$n` supported.
- Claude Code skills use the Agent Skills standard: folder `frontui-web/` with `SKILL.md` and `name` + `description` frontmatter; commands live in `.claude/commands/*.md`.
- Kiro steering: plain markdown in `.kiro/steering/` (no required frontmatter); optional `inclusion` mode documented as `always`/`fileMatch`/`manual` but kept as `always` by default for safety.
- If an agent changes its format, update `src/targets.js` and the `agents/` adapters; `frontui-web doctor` will report missing files.

## License

MIT. See `LICENSE`.