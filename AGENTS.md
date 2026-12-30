# AGENTS.md — Vin

Vin is a mobile wine-tracking app, built in small iterations. Features are defined per sprint;
keep the codebase as small as the current features need.

## Stack
Expo SDK 58 (React Native, Expo Router, TypeScript strict) · Supabase (Postgres + Auth + RLS) · pnpm

## Layout
```
src/app/            routes only — thin files that render a screen from a feature
src/features/<x>/   one folder per feature: screens, components, hooks, data access
src/components/     shared UI (themed-text, themed-view, …)
src/constants/      theme tokens · src/lib/ env, supabase client, secure storage
supabase/           config.jsonc, migrations/, tests/ (pgTAP)
```

## Commands
```bash
pnpm start            # Expo dev server
pnpm verify           # lint + typecheck + tests — must pass before every commit
pnpm db:start         # local Supabase (Docker) · pnpm db:reset · pnpm db:test · pnpm db:types
npx expo install <pkg>   # add Expo/RN deps (SDK-matched versions), never plain pnpm add
```

## Rules
- **Expo changes every SDK**: check the version in package.json and the docs
  (https://docs.expo.dev/llms.txt) instead of relying on memory. Prefer the Expo plugin skills.
- **Security**: every `public` table gets RLS + policies + a pgTAP test (a guard test enforces RLS).
  Ownership comes from `auth.uid()`, never from client input. Only `EXPO_PUBLIC_*` publishable
  values in the app; session tokens only via `src/lib/secure-storage.ts`.
- Data access goes through `src/lib/supabase.ts`, called from a feature's hooks — not from screens.
- Never hand-edit `ios/`, `android/` (generated) or `src/lib/database.types.ts` (`pnpm db:types`).
- Never edit an applied migration; add a new one (`supabase migration new <name>`).
- Add abstractions (packages, i18n, state libraries, design system) only when a feature needs them.
- Conventional Commits, small focused changes.
