# Referral program — dashboard

Single-screen referral-program dashboard built to a Figma screenshot as a frontend
test task. The goal is real-world quality: clean architecture, strict typing, i18n,
accessibility, a responsive layout, and tests for the logic.

## Stack

- **Next.js 16** (App Router) + **React 19**
- **TypeScript** strict (`strict` + `noUncheckedIndexedAccess`) — zero `any`
- **MUI v9** + Emotion SSR, **MUI X DataGrid** for the table
- **MobX 6** + `mobx-react-lite` for state
- **next-intl v4** for i18n (`ru` default, `en`)
- **Vitest** + Testing Library

## Getting started

Requires **Node ≥ 20.9** (Next 16 floor).

```bash
npm ci
npm run dev      # http://localhost:3000
```

## Checks

All four must stay green:

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # ESLint — also enforces FSD import boundaries
npm test            # Vitest (logic + a few render tests)
npm run build       # production build
```

## Architecture — Feature-Sliced Design

Next routing lives in the root `app/` (thin, server-only). All FSD layers live under
`src/`, with dependencies pointing **down** only:

```
app → views → widgets → features → entities → shared
```

```
app/           Next App Router — routing only (server components)
src/app/       providers (MUI theme + Emotion SSR, NextIntl, MobX), global styles
src/views/     ReferralPage — the single screen (shell + stats / toolbar / table groups)
src/widgets/   AppHeader, AppSidebar — layout chrome
src/entities/  Referral, ReferralStats — pure domain (model types/store, lib derives, api)
src/shared/    config (i18n, tokens), lib (formatters/date/hooks), ui (primitives), api (mock)
messages/      ru.json, en.json
```

The referrals table is self-contained under `views/ReferralPage/ui/table/`: the DataGrid, the
mobile `ReferralCard`, the `useReferralColumns` hook and the per-field renderers (`table/cells/*`).
These are page presentation, so they live next to their only consumer rather than in `entities/`,
which keeps the entity layer to domain logic only.

There is no populated `features/` layer: for one screen, search / filter / sort live as
view-state on the `Referral` store, and copy-link / share are toolbar components
delegating to `shared/lib`. The layer order is enforced in `eslint.config.mjs`, not just
by convention.

## i18n

- Locale comes from a `NEXT_LOCALE` **cookie**, falling back to `Accept-Language`, then
  the default — there is no `/[locale]` URL segment. The switcher sets the cookie via a
  server action and re-renders.
- All user-facing strings go through typed message keys (`messages/{ru,en}.json`).
- Dates and relative time are locale-aware (`next-intl`); USD amounts use a fixed brand
  format (`$20 000.20`) regardless of language, matching the design.

## What is mocked / out of scope

- **No backend.** `shared/api/mockRequest` simulates latency and fails only on a
  deterministic toggle (`?fail=referrals|stats|all` or `NEXT_PUBLIC_MOCK_FAIL`), so the
  loading and error states are demonstrable without randomness.
- Action buttons (pay, QR, share, named invite, row actions) are visual — there is no
  backend behind them.
- Deliberately skipped as over-engineering for a test task: real API/MSW, Redux/TanStack
  Query, e2e / visual-regression tests, search debounce, row virtualization.
