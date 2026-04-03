# Acceptance Checklist

## Build
- [ ] `npm run build` completes without errors
- [ ] `npm run typecheck` passes
- [ ] `npm run lint` passes

## Functionality
- [ ] Home page renders correctly
- [ ] All routes work (no 404 for expected pages)
- [ ] Responsive layout on mobile / tablet / desktop

## Accessibility
- [ ] `npx playwright test` — zero axe-core violations
- [ ] Keyboard navigation works
- [ ] Color contrast meets WCAG AA

## Docker
- [ ] `docker build -f Dockerfile.static .` succeeds (with output: "export")
- [ ] `docker build -f Dockerfile.ssr .` succeeds (with output: "standalone")
- [ ] Container serves on port 3000

## Code Quality
- [ ] No hardcoded secrets or API keys
- [ ] Environment variables via `.env.example`
- [ ] TypeScript strict mode, no `any` types
