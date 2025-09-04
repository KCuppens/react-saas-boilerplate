# 📌 GitHub Issues Plan — React + Vite Boilerplate (TypeScript)

Goals: lightning-fast dev, clean architecture, great tests, easy theming, production-ready builds.  
Defaults: **Vite + React + TypeScript**, **ESLint/Prettier**, **Vitest + Testing Library**, **Playwright**, **React Router**, **TanStack Query**, **Zustand**, **Husky + lint-staged**. Optional toggles via flags: **Tailwind**, **shadcn/ui**, **i18n (react-intl)**, **OpenAPI client**.

---

## Phase 0 — Scaffold & DX

### Issue 1 — Project scaffold

- Create structure:
  /public/
  /src/
  app/ # app shell, routing, providers
  components/ # shared ui
  features/ # slice-based domains
  hooks/
  lib/ # api, utils, config
  pages/ # route-level components (if you prefer pages vs routes/)
  styles/
  test/ # test utils
  main.tsx
  vite-env.d.ts
  .editorconfig
  .eslintignore
  .gitignore
  .nvmrc (optional)
  index.html
  package.json
  README.md
  tsconfig.json
  tsconfig.node.json
  vite.config.ts
- Initialize with `pnpm` (preferred) or `npm`.
- Scripts: `dev`, `build`, `preview`, `typecheck`.

**AC**

- `pnpm dev` serves app; base route renders.

---

### Issue 2 — TypeScript config & path aliases

- Strict TS: enable `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noImplicitOverride`.
- Path aliases: `@app/*`, `@lib/*`, `@features/*`, `@components/*`.
- Vite `resolve.alias` mapping + `tsconfig.json` `paths`.

**AC**

- Import from `@lib/config` works in TS + Vite.

---

### Issue 3 — ESLint + Prettier baseline

- ESLint with: `@typescript-eslint`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, `eslint-plugin-unicorn`.
- Prettier + `eslint-config-prettier`.
- Add curated rules (no default export for components optional).
- Add `pnpm lint` and `pnpm format`.

**AC**

- `pnpm lint` passes; prettier formats on save (VSCode settings doc).

---

### Issue 4 — Husky + lint-staged (pre-commit)

- Install Husky; set pre-commit hook to run `lint-staged`.
- `lint-staged`:
- `*.{ts,tsx}` → `eslint --fix` then `prettier --write`
- `*.{js,jsx,css,md,json}` → `prettier --write`
- Optional `commitlint` with Conventional Commits.

**AC**

- Badly formatted file is auto-fixed or blocks commit.

---

## Phase 1 — App Shell, Routing, State, Data

### Issue 5 — App shell & routing

- React Router v6: `BrowserRouter`, lazy routes, error boundaries, not-found.
- `app/providers.tsx`: QueryClientProvider, Zustand persist gate, ThemeProvider (if Tailwind).

**AC**

- Base routes: `/` (Home), `/about`, `/*` (404). Code-splitting enabled.

---

### Issue 6 — State management (Zustand)

- `lib/store/createStore.ts` factory; example slice `useSessionStore` with persist.
- Pattern docs: feature slices live in `/features/<feature>/store.ts`.

**AC**

- Session store persists a simple value; devtools toggle by env.

---

### Issue 7 — Data fetching (TanStack Query)

- `lib/api/client.ts` fetch wrapper (with `fetch` or `axios`).
- Query example: `useHelloQuery` hits `/api/hello` (mock via MSW in tests).

**AC**

- Example component renders query result + loader + error state.

---

### Issue 8 — Env & config

- `lib/config.ts` reads from `import.meta.env` with a Zod schema.
- Document `.env.example` with: `VITE_API_BASE_URL`, `VITE_APP_NAME`, `VITE_FEATURE_TAILWIND`, etc.
- Throw on missing required vars in prod.

**AC**

- Invalid env at build fails with clear error.

---

## Phase 2 — Styling & UI

### Issue 9 — Tailwind (optional flag)

- Add Tailwind + PostCSS; base styles in `src/styles/globals.css`.
- Dark mode class strategy.
- If `VITE_FEATURE_TAILWIND=false`, tree keeps minimal CSS setup.

**AC**

- Utility classes work; dark mode toggles.

---

### Issue 10 — shadcn/ui (optional)

- Setup shadcn generator; pre-install `Button`, `Card`, `Dialog`, `Input`, `Toaster`.
- Document how to add more components.

**AC**

- Demo page showing components.

---

### Issue 11 — Theming & tokens

- `styles/tokens.css` (CSS vars) or Tailwind `theme.extend`.
- Provide light/dark tokens and spacing/typography scale.

**AC**

- Theme switcher updates tokens live.

---

## Phase 3 — Testing & Quality

### Issue 12 — Vitest + Testing Library

- Configure Vitest (jsdom), RTL utilities in `src/test/setup.ts`.
- Add example unit tests for a component and a hook.

**AC**

- `pnpm test` runs and shows coverage (setup `vitest --coverage`).

---

### Issue 13 — MSW (Mock Service Worker)

- Test-time MSW handlers for `/api/hello`.
- Optional `pnpm dev:msw` for local mocking.

**AC**

- Query test uses MSW, no real network.

---

### Issue 14 — Playwright e2e

- Setup Playwright; add `e2e/home.spec.ts` that loads `/` and checks title/content.
- GitHub Actions job to run headed=false.

**AC**

- `pnpm e2e` passes locally and in CI.

---

### Issue 15 — Accessibility & performance checks (optional)

- Add `eslint-plugin-jsx-a11y`.
- Add Lighthouse CI GitHub Action (optional).

**AC**

- Example page passes basic a11y lint; LHCI runs in CI (if enabled).

---

## Phase 4 — API Client & i18n (Optional)

### Issue 16 — OpenAPI TypeScript client (optional)

- If API exposes OpenAPI, add `openapi-typescript` + `orval` (or `openapi-fetch`).
- Script `pnpm gen:api` to generate types & client.

**AC**

- Consuming `@lib/api/generated` yields typed calls.

---

### Issue 17 — i18n (react-intl)

- `IntlProvider` in app providers; `en.json` messages file.
- `useLocale` hook; `lang` persisted in local storage.
- Script to check missing keys.

**AC**

- Toggle language; content updates.

---

## Phase 5 — Build, Deploy, Docs

### Issue 18 — Production build & preview

- Optimize Vite config: splitting, `build.target`, `rollupOptions`, `sourcemap` env-gated.
- `pnpm build && pnpm preview` docs.

**AC**

- Preview serves built app on 4173.

---

### Issue 19 — Dockerfile & Compose (optional)

- Multi-stage Dockerfile:
- builder → `pnpm install --frozen-lockfile` + `pnpm build`
- runner → `node:alpine` + `serve` static
- `compose.yml` for local static preview with env injection (if needed).

**AC**

- `docker build` succeeds; container serves app.

---

### Issue 20 — GitHub Actions CI

- Jobs:
- `install` (cache pnpm)
- `lint`
- `typecheck`
- `test` (vitest)
- `e2e` (playwright)
- `build`
- Optional artifact upload of `dist/`.

**AC**

- All jobs green on PR.

---

### Issue 21 — Storybook (optional)

- Add Storybook with Vite builder, TS preset, a11y addon.
- Stories for core UI buttons/inputs.

**AC**

- `pnpm storybook` runs; 2–3 stories visible.

---

## Cross-cutting

### Issue 22 — Error boundary & logging

- Global `<ErrorBoundary>` with fallback UI + reset.
- Minimal client logger that redacts PII and batches (hook for Sentry later).

**AC**

- Error thrown in child shows fallback; reset works.

---

### Issue 23 — Feature flags (client)

- Super simple client-side flags in `config.ts` (env-based) or a `FlagsProvider` pulling from JSON.
- `useFlag('foo')` hook; SSR-safe defaulting.

**AC**

- Toggles hide/show a demo feature.

---

### Issue 24 — README polish (usage-first)

- Add quick start, folder map, scripts, env, patterns, testing, deploy notes.
- Include “Why this over CRA/Next?” FAQ.

**AC**

- New dev sets up in <5 min following README.

---

# 📘 README.md — React + Vite Boilerplate

A modern React + Vite + TypeScript starter focused on **speed**, **stability**, and **scale**.

## ✨ Features

- ⚡ **Vite + React + TS** with strict settings
- 🧹 **ESLint + Prettier** with Husky + lint-staged pre-commit
- 🧪 **Vitest + React Testing Library** (+ MSW)
- 🎭 **Playwright** e2e (CI-ready)
- 🧭 **React Router** + code-splitting
- 🔁 **TanStack Query** for data fetching & caching
- 🧱 **Zustand** for lightweight state (persist + devtools)
- 🎨 **Tailwind** + **shadcn/ui** _(optional)_
- 🌍 **react-intl** i18n _(optional)_
- 🧬 **OpenAPI client** generation _(optional)_
- 🐳 Dockerfile & GitHub Actions _(optional)_

## 🚀 Quick Start

```bash
pnpm i
cp .env.example .env
pnpm dev
```
