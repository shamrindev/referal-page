# Referral program — dashboard

Single-screen referral-program dashboard built to a Figma screenshot as a frontend
test task. The focus is real-world quality: clean architecture, strict typing, i18n,
accessibility, responsive layout, and tests for the logic.

## Stack

- **Next.js 16** (App Router) + **React 19**
- **TypeScript** strict (`strict` + `noUncheckedIndexedAccess`) — zero `any`
- **MUI v9** + Emotion SSR (`@mui/material-nextjs`)
- **MobX 6** + `mobx-react-lite` for state
- **next-intl v4** for i18n (`ru` default, `en`)
- **Vitest** + Testing Library for tests

## Getting started

Requires **Node ≥ 20.9** (Next 16 floor).

```bash
npm ci
npm run dev      # http://localhost:3000
```

## Verification

All four stay green:

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # ESLint (flat config) — also enforces FSD import boundaries
npm test            # Vitest (logic + a couple of render tests)
npm run build       # production build (Turbopack)
```

## Architecture — Feature-Sliced Design

Next routing lives in the root `app/` (thin, server-only). All FSD layers live under
`src/`, with dependencies pointing **down** only:

```
app → views → widgets → features → entities → shared
```

```
app/                 Next App Router — routing only (server components)
src/app/             FSD app layer: providers (MUI theme + Emotion SSR, NextIntl, MobX), styles
src/views/           ReferralPage — the single screen (ui shell + stats/toolbar/table groups)
src/widgets/         AppHeader, AppSidebar (cross-page layout chrome)
src/entities/        Referral, ReferralStats (model: types/store, ui: row/card/badges)
src/shared/          config (i18n, tokens), lib (formatters/hooks), ui (primitives), api (mock)
messages/            ru.json, en.json
```

The five would-be features (search / filter / sort / copy-link / share) are deliberately
**folded** for a single screen: search/filter/sort live as view-state on the `Referral`
entity store, and copy/share are toolbar components under `views/` delegating to
`shared/lib`. The import boundaries are enforced in `eslint.config.mjs`, not just by
convention.

## i18n

- Locale is resolved from a `NEXT_LOCALE` **cookie**, falling back to the request's
  `Accept-Language` (q-weighted), then the default — there is no `/[locale]` URL segment.
  Switching the language sets the cookie via a server action and re-renders.
- All user-facing strings go through typed message keys (`messages/{ru,en}.json`).
- Dates and relative time are locale-aware (`next-intl` `useFormatter`); USD amounts use a
  fixed brand format (`$20 000.20`) on purpose, matching the design regardless of language.

## What is mocked / out of scope

- **No backend** — `shared/api/mockRequest` simulates latency and exposes a deterministic
  failure toggle (`?fail=referrals|stats|all` or `NEXT_PUBLIC_MOCK_FAIL`) so the loading and
  error states are demonstrable without randomness.
- Visual / no-op buttons (Pay, QR, share, named invite, row actions) — there is no backend.
- Deliberately **not** done (would be over-engineering for a test task): real API/MSW,
  Redux/TanStack Query, e2e/visual regression, search debounce/virtualization.
