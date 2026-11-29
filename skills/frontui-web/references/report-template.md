# When to read this: when producing the audit report.

# Report template

Copy this structure. Rate every finding. Include file and line. Give a minimal fix. Do not apply fixes without approval.

```
# FrontUI Web Security Audit

Project: <name>
Scope: <paths>
Date: <date>
Summary: Critical X, High Y, Medium Z, Low W, Info V

## Critical
- [C-1] <title>
  - File: <path>:<line>
  - Why it matters: <one sentence>
  - Minimal fix: <one or two lines>

## High
- [H-1] ...

## Medium
- [M-1] ...

## Low
- [L-1] ...

## Info
- [I-1] ...

## Passed checks
- List categories with no findings.

## Next steps
- Ask: "Apply these fixes? (yes/no/partial)"
```

Rules:
- No finding without a file and line.
- No fix without a reason.
- Prefer minimal diffs.
- If the scanner was used, paste the JSON summary and reference the raw output.