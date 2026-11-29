# Changelog

All notable changes to FrontUI Web are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.1] - 2026-11-29

### Changed
- Restored `repository`, `homepage`, `bugs`, and `author` metadata in `package.json`, pointing to `github.com/Mochizhouuu/frontui-web`.

## [1.0.0] - 2026-11-29

### Added
- First stable release of the FrontUI Web skill package.
- `frontui-web` CLI: `install`, `uninstall`, `doctor`, `palette`, `lint`, `audit`, `list` with `--global`, `--target`, `--dry-run`, `--force`, and `--json` support.
- Multi-agent installer with auto-detection for Opencode, Claude Code, Kiro, and a generic `AGENTS.md` target.
- Skill router (`skills/frontui-web/SKILL.md`) with 11 reference documents and 5 zero-dependency Node scripts:
  - `contrast-check.mjs`, `palette-gen.mjs`, `gradient-check.mjs`, `slop-lint.mjs`, `vuln-scan.mjs`.
- Curated library of 12 non-default color palettes with light/dark tokens and contrast results.
- Design tokens, Tailwind preset, and security header templates (`tokens.css`, `tailwind.preset.js`, `security-headers._headers`, `csp-examples.md`).
- Test suite with a deliberately sloppy fixture and a clean fixture, plus GitHub Actions CI.