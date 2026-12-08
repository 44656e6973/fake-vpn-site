# SHITDEALER LAB

Landing page for an independent engineering laboratory: software, networks,
Linux and infrastructure experiments. The visual language is a dark steel-blue
technical interface built with Tailwind CSS utilities.

## Stack

- **React 19 + TypeScript + Vite** — application shell and build tooling.
- **Tailwind CSS v4** via `@tailwindcss/vite` — all component styling.
- **clsx** — conditional class composition.
- **lucide-react** — tree-shakable icon set.
- **@fontsource-variable/inter** — self-hosted Inter, no external font CDN.
- **Oxlint** — linting.
- **Native CSS transitions + IntersectionObserver** — reveal animations without
  an animation dependency.

## Commands

```bash
npm install
npm run dev       # local dev server
npm run lint      # oxlint
npm run build     # tsc -b + vite build
npm run preview   # serve the production build
npm run audit     # npm audit, fails on high/critical
npm run verify    # lint + build + audit
```

## Docker

The production image is a two-stage build: Node compiles the app, then the
static output is served by `nginxinc/nginx-unprivileged` as a non-root user.

```bash
docker compose up -d --build     # http://localhost:8080
docker compose logs -f web
docker compose down
```

`PORT=9090 docker compose up -d --build` changes the published port. The
container binds to `127.0.0.1` by default (use it behind a reverse proxy); set
`BIND_ADDR=0.0.0.0` to publish it on all interfaces.

Without Compose:

```bash
docker build -t shitdealer-lab .
docker run -d --name shitdealer-lab \
  -p 8080:8080 \
  --read-only \
  --tmpfs /tmp --tmpfs /var/cache/nginx \
  --cap-drop ALL \
  --security-opt no-new-privileges \
  shitdealer-lab
```

- `Dockerfile` — multi-stage build (Node 24 → unprivileged nginx 1.30).
- `docker/nginx.conf` — SPA fallback, gzip, long-lived asset caching, security
  headers and the same CSP as the Vite build.
- `docker-compose.yml` — port mapping, healthcheck, read-only root filesystem,
  dropped capabilities.
- `.dockerignore` — keeps `node_modules`, `dist`, git metadata and local secrets
  out of the build context.

The container listens on **8080** (not 80), so nginx runs without root. The
health endpoint is `GET /healthz`.

## Project structure

```text
src/
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero/
│   │   │   ├── Hero.tsx
│   │   │   ├── HeroContent.tsx
│   │   │   ├── LabPanel.tsx
│   │   │   └── TopologyDiagram.tsx
│   │   ├── Services/
│   │   ├── Approach/
│   │   ├── Projects/
│   │   ├── Stack/
│   │   ├── About/
│   │   └── Contact/
│   └── ui/
│       ├── Button.tsx
│       ├── Container.tsx
│       ├── Eyebrow.tsx
│       ├── FieldNote.tsx
│       ├── Micro.tsx
│       ├── Section.tsx
│       ├── SectionHeading.tsx
│       ├── StatusBadge.tsx
│       ├── Tag.tsx
│       ├── TagList.tsx
│       ├── BrandMark.tsx
│       └── ServiceIcon.tsx
├── content/        # copy, navigation, projects, stack, principles
├── hooks/
│   ├── useActiveSection.ts
│   ├── useReveal.ts
│   └── useScrollProgress.ts
├── lib/
│   ├── cn.ts
│   └── motion.ts
├── styles/
│   ├── theme.css   # Tailwind @theme tokens + breakpoints
│   └── base.css    # @layer base: body, selection, focus, reduced motion
├── App.tsx
├── index.css
└── main.tsx
```

Content is kept out of components in `src/content/*.ts`, so sections can be
reordered or reused without touching copy.

## Styling conventions

- Design tokens live in `src/styles/theme.css` under `@theme`:
  `bg-page`, `text-ice`, `text-muted`, `border-line`, `text-steel-bright`,
  `font-mono`, etc.
- Breakpoints follow the original design:
  `sm` = 560px, `md` = 760px, `lg` = 980px. Use `max-sm:`, `max-md:` and
  `max-lg:` for the responsive overrides.
- Component-specific styling is written as Tailwind utility strings in JSX.
  Shared primitives are extracted into `components/ui`.
- The reveal animation is shared through `useReveal` + `revealClasses()`.
  `prefers-reduced-motion` is respected by both the hook and `base.css`.
- Arbitrary values are used only for exact design values that do not fit the
  default scale, for example `rounded-[13px]` or
  `text-[clamp(48px,6.4vw,82px)]`.

## Security

Security headers and a production CSP are configured in `vite.config.ts` for
static hosting. `public/_headers` provides the same headers for
Netlify/Cloudflare Pages, and `public/.well-known/security.txt` (RFC 9116) lists
the vulnerability contact. The Docker image repeats the headers in
`docker/nginx.conf` and runs nginx as a non-root user on a read-only filesystem
with all capabilities dropped. There are no third-party scripts, trackers,
remote fonts, or dangerous HTML APIs. See [SECURITY.md](./SECURITY.md) for the
full baseline and reporting instructions.

Replace the placeholder security contact in `SECURITY.md` before publishing.
