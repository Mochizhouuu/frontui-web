# When to read this: when configuring CSP for a specific framework or CDN.

# CSP examples

## Strict (recommended)

```
default-src 'self';
script-src 'self';
style-src 'self' 'unsafe-inline';
img-src 'self' data:;
font-src 'self';
connect-src 'self';
frame-ancestors 'none';
base-uri 'self';
form-action 'self'
```

## Next.js (nonce via middleware)

Use a nonce and set `script-src 'self' 'nonce-<random>'`. Do not use `'unsafe-inline'` for scripts.

## Vite / static (Cloudflare Pages `_headers`)

```
/*
  Content-Security-Policy: default-src 'self'; script-src 'self'; frame-ancestors 'none'
  X-Content-Type-Options: nosniff
```

## SvelteKit (hooks.server.js)

Set `Content-Security-Policy` on the response with a per-request nonce.

## Nuxt (route rules)

```ts
routeRules: { '/**': { headers: { 'content-security-policy': "default-src 'self'; frame-ancestors 'none'" } } }
```

## Astro

Set headers in `astro.config.mjs` or use a `_headers` file with your adapter.

## Report-only

Start with `Content-Security-Policy-Report-Only` and a `report-uri`, fix violations, then enforce.

## Notes

- `'unsafe-inline'` for styles is often required by CSS-in-JS; document it.
- Pin CDN versions and add `integrity` (SRI) for third-party scripts.
- Avoid wildcard `*` with credentials in CORS.