---
description: Run FrontUI Web vulnerability audit only, no edits
---

Run the FrontUI Web audit workflow on: $ARGUMENTS

Use `skills/frontui-web/references/vuln-checklist.md` and `node skills/frontui-web/scripts/vuln-scan.mjs <path> --json`. Produce a severity-rated report (Critical/High/Medium/Low/Info) with file, line, why it matters, and a minimal fix. Ask before applying fixes.