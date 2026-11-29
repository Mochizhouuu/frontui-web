# When to read this: before running the security audit, and as the audit checklist itself.

# Frontend vulnerability checklist

Audit scope: web frontend only. Do not audit backend services unless the frontend calls them insecurely.

## XSS and injection

- `innerHTML` with user input (Critical).
- `dangerouslySetInnerHTML`, `v-html`, `{@html}` without sanitization (Critical).
- Unsanitized markdown rendering (High).
- `document.write`, `eval`, `new Function` (High).
- Inline event handlers (`onclick=`) and `javascript:` URLs (Medium).
- Template injection via server-rendered strings (Critical if user-controlled).

## DOM and navigation

- DOM clobbering via untrusted IDs/names (Medium).
- `postMessage` without origin check (High).
- Open redirects from user-controlled params (Medium).
- `target="_blank"` without `rel="noopener noreferrer"` (Medium).

## Data exposure

- Sensitive data in `localStorage`/`sessionStorage` (High).
- Tokens in URLs or query strings (High).
- Secrets/API keys in client bundles (Critical).
- `.env` values exposed via `VITE_`/`NEXT_PUBLIC_` prefixes (High).

## Headers and transport

- Missing CSP (High).
- Missing `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` (Medium).
- CORS misconfiguration (`*` with credentials) (High).
- Mixed content (http on https) (Medium).
- Clickjacking: missing `frame-ancestors` (Medium).

## Third-party and supply chain

- CDN scripts without Subresource Integrity (High).
- Unpinned CDN versions (Medium).
- `npm audit` findings; outdated or abandoned packages (Medium/High).
- Typosquatting hints in package names (High).
- Suspicious `postinstall` scripts (High).

## Build and debug

- Source maps exposed in production (Medium).
- Debug code or `console.log` leaking data (Low/Medium).
- Feature flags or internal URLs in client code (Low).

## Forms and files

- Client-only validation assumed as security (Medium).
- No CSRF awareness for state-changing forms (High if cookie auth).
- `autocomplete` on sensitive fields where inappropriate (Low).
- File upload previews without type/size checks (Medium).

## Output

Produce a severity-rated report (Critical/High/Medium/Low/Info) with file, line, why it matters, and a minimal fix. See `references/report-template.md`. Ask before applying fixes.