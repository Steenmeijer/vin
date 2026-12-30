@AGENTS.md

## Claude Code
- Recommended plugins: **expo** (enabled in `.claude/settings.json`) and **supabase**
  (official; install via the plugin directory for DB/MCP work).
- Use built-in `/code-review` before larger commits and `/security-review` for auth, RLS or
  storage changes.
- Work in small steps; run `pnpm verify` before saying something is done.
