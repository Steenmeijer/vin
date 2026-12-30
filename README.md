# Vin

A mobile app for wine tracking. Expo (React Native) + Supabase, built in small iterations.

## Getting started

Requirements: Node 22+, pnpm (`corepack enable`), Docker for the local database.

```bash
pnpm install
pnpm db:start                 # prints the local API URL + publishable key
cp .env.example .env.local    # fill in those two values
pnpm db:reset                 # apply migrations
pnpm start                    # open in Expo Go or a dev build
```

`pnpm verify` runs lint, typecheck and tests. Agent instructions are in [AGENTS.md](AGENTS.md).
