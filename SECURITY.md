# Security Policy

## Supported versions

Only the current `main` branch is supported with security updates.

## Reporting a vulnerability

Please report vulnerabilities privately. Replace the placeholder below with a
real security contact before publishing the site:

- **Email:** `security@shitdealer.site` (placeholder)
- **Telegram:** add the real contact before publication

Do not open a public issue for an unresolved vulnerability. Include the affected
route, reproduction steps, impact, and any suggested fix.

## Security baseline

- **No third-party runtime scripts.** The site loads only its own bundled
  JavaScript and CSS. There are no CDNs, analytics, trackers, or remote fonts.
- **Self-hosted fonts.** Inter is bundled through `@fontsource-variable/inter`.
- **No dangerous HTML APIs.** The codebase does not use
  `dangerouslySetInnerHTML`, `innerHTML`, `eval`, or `document.write`.
- **React escaping.** All content is rendered as React text nodes or attributes.
- **Content Security Policy.** A strict CSP is injected into the production HTML
  by `vite.config.ts` and sent as an HTTP header in preview and via
  `public/_headers`. It allows only same-origin scripts, styles, fonts and
  images (plus `data:` images) — no inline scripts or inline styles.
- **Security contact.** `public/.well-known/security.txt` follows RFC 9116 and
  points reporters at this policy.
- **Security headers.** `X-Content-Type-Options`, `X-Frame-Options`,
  `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`,
  `Cross-Origin-Embedder-Policy`, `Cross-Origin-Resource-Policy`,
  `X-Permitted-Cross-Domain-Policies`, and HSTS are configured for preview and
  static hosting.
- **Dependency auditing.** Run `npm run audit` (high and critical findings fail)
  or the full `npm run verify` pipeline.
- **Hardened container.** The Docker image uses an unprivileged nginx base,
  listens on port 8080, runs with a read-only root filesystem, dropped
  capabilities, `no-new-privileges`, and an HTTP healthcheck.

## Deployment note

`public/_headers` is understood by Netlify and Cloudflare Pages. Other hosts
must repeat the same headers in their server or reverse-proxy configuration.
The CSP is also embedded as a `<meta>` tag in the production build, but
`frame-ancestors` only works as a real HTTP header.

The build copies `SECURITY.md` to `/SECURITY.md`, so the RFC 9116 `Policy` URL
in `/.well-known/security.txt` resolves on every hosting target.
