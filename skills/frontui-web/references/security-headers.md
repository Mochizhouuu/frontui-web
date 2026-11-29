# When to read this: when configuring CSP, security headers, or deploying to Cloudflare/Netlify/Vercel/Nginx.

# Security headers

## Baseline

```
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload (HTTPS only)
Cross-Origin-Opener-Policy: same-origin
```

## Cloudflare Pages / Netlify `_headers`

```
/*
  Content-Security-Policy: default-src 'self'; script-src 'self'; frame-ancestors 'none'
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
```

## Vercel `vercel.json`

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" }
      ]
    }
  ]
}
```

## Nginx

```
add_header X-Content-Type-Options nosniff always;
add_header Referrer-Policy strict-origin-when-cross-origin always;
add_header Content-Security-Policy "default-src 'self'; frame-ancestors 'none'" always;
```

## SRI

```html
<script src="https://cdn.example.com/lib@1.2.3/lib.min.js" integrity="sha384-..." crossorigin="anonymous"></script>
```

Pin exact versions. Never use `@latest` in production.

## CSP notes

- Avoid `'unsafe-inline'` for scripts; use nonces or hashes.
- `style-src 'unsafe-inline'` is often required by CSS-in-JS; document it.
- Test CSP in report-only mode first.