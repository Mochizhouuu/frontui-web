# When to read this: before choosing a framework pattern or editing framework-specific files.

# Framework notes

## Plain HTML/CSS/JS

- Prefer semantic HTML and external CSS with custom properties.
- Use `defer` for scripts. Avoid inline event handlers.
- Set CSP via `_headers` or server config.

## React

- Avoid `dangerouslySetInnerHTML` unless sanitized with a maintained library.
- Use `useId` for form labels. Keep focus management in modals.
- Prefer CSS modules or Tailwind with tokens, not inline style objects everywhere.
- Next.js: set security headers in `next.config.js`; do not expose secrets via `NEXT_PUBLIC_*`.

## Vue

- Avoid `v-html` on user input. Use `sanitize-html` if required.
- Use `<label for>` and `aria-describedby`.
- Nuxt: set headers via `nuxt.config.ts` route rules.

## Svelte

- Avoid `{@html}` on untrusted input.
- Use scoped styles with tokens.
- SvelteKit: set headers in `hooks.server.js` or `svelte.config.js`.

## Astro

- Use `is:html` sparingly and sanitize.
- Astro: set headers in `astro.config.mjs` or via adapter/`_headers`.

## Tailwind

- Use the preset in `templates/tailwind.preset.js`.
- Do not use `rounded-2xl shadow-lg` everywhere; use tokens.
- Configure `prefers-reduced-motion` variants.

## Vite / static

- Keep secrets out of `VITE_*` variables; they are public.
- Add `_headers` for Cloudflare Pages/Netlify; `vercel.json` for Vercel.
- Pin CDN versions and add SRI for third-party scripts.

## Build hygiene

- Disable source maps in production or keep them private.
- Remove `console.log` that leaks data.
- Run `npm audit` and review `postinstall` scripts.