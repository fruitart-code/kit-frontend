# kit-frontend

Next.js 15 + Tailwind CSS 4 + shadcn/ui starter kit for the OpenClaw delivery pipeline.

## Quick Start

```bash
npm install
npm run dev        # http://localhost:3000
```

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript type check |
| `npm run test:e2e` | Playwright + axe-core a11y tests |

## Structure

```
src/
  app/
    layout.tsx       — root layout (Inter font, metadata)
    page.tsx         — home page
    globals.css      — Tailwind + shadcn design tokens
  components/
    ui/              — shadcn/ui components (add via npx shadcn@latest add)
  lib/
    utils.ts         — cn() helper
e2e/
  accessibility.spec.ts — axe-core a11y test
```

## Adding shadcn/ui Components

```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add input
```

## Docker

**Static export (nginx):**
```bash
# Set output: "export" in next.config.ts first
docker build -f Dockerfile.static -t kit-frontend:static .
docker run -p 3000:3000 kit-frontend:static
```

**SSR (standalone):**
```bash
# Set output: "standalone" in next.config.ts first
docker build -f Dockerfile.ssr -t kit-frontend:ssr .
docker run -p 3000:3000 kit-frontend:ssr
```

## CI

GitHub Actions runs lint + typecheck + build on every push/PR to `main`.
