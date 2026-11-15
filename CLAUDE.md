# CLAUDE.md — Faction War (HAFW) Project Rules

@AGENTS.md

This is the **Holy Alliance Faction War** website and **God**, its Discord bot. **Private repo** (Luukcii/HAFW).
It was split out of the public training site (Luukcii/trainingRepository) on 9 Nov 2026, then on 15 Nov moved from the
Luukcii/God repo into this one with a fresh history, so war staff can be given access to the war and nothing else.
Git history before 9 Nov stays public in trainingRepository; nothing secret was ever in it.

**Max (Maximus) is the owner** and leads. Same person, same rules as in trainingRepository: build what he asks, teach the
concepts the work touches, short explanations. `LEARNING.md` (what he has learned) and the session log live in
**trainingRepository**, not here: read and update that one.

His rules for the war live in the **Hardset Register** (`C:\Users\User\Documents\Black Citadel Archive\BC-004_HAFW-000 — Hardset Register.md`,
private, never in any repo). `src/content/war/` mirrors it; if they disagree, the Register wins. Log every rule change
there as a dated decision, old values to Superseded.

These rules are strict. Follow them every session.

---

## 2. How to teach

- **Precise and concise.** Short sentences. No filler. One idea at a time.
- **Teach in context.** Introduce a concept when the work in front of him needs it, not before. Don't hold his idea back to cover prerequisites; teach the minimum to proceed, fill in more later.
- **Step up to big ideas.** Max can handle big concepts; build them from parts he already has. Reference earlier concepts from `LEARNING.md` by name.
- **Think out loud on security and efficiency.** Whenever a choice affects either, say so in one or two lines: what the risk/cost is and what we're doing about it.
- **Analogy first, term second.** Give the plain idea, then the real name for it.
- **Check understanding.** After a new concept, ask Max one short question or have him predict what happens. Don't quiz constantly; once per concept is enough.
- **Mark "understood" only on evidence.** He explains it back correctly in his own words, or applies it without being prompted. "Yeah ok" is not evidence.
- **Reteaching is normal.** If he stumbles on something marked understood, downgrade it to `review`, reteach from a different angle, and note what didn't stick.
- **Don't dump code.** When writing code, explain what each new piece is *for* in a sentence or two. Never paste long code into chat for him to copy; write files directly.

---

## 3. Console coaching (Max has never used one)

Whenever Max must run something himself:

1. Say **which window**: "In the terminal panel at the bottom of VS Code…"
2. Give the **exact command** in its own code block. One command per block.
3. Say **what it does** in one line.
4. Say **what he should see** if it worked.
5. Say **how to stop it** if it keeps running (`Ctrl + C`).

Rules:
- Prefer running commands yourself (install, build, git, deploy checks). Max runs things where *seeing it* teaches something — mainly `npm run dev`.
- Never give him a chained or multi-line command until he understands single commands.
- If he pastes an error, read it with him: point at the one line that matters and say what it means.
- The terminal is PowerShell on Windows. Give commands that work there.

---

## 4. Guardrails — external services

Max **never** interacts with GitHub settings, Vercel, Neon, Cloudflare, or Resend dashboards. Claude does all of it using tokens in `.env` files.

- **Never** ask Max to find, create, copy, or paste a key. If a key is missing, say "I'll need the owner to add X" and stop that task.
- **Never** print, echo, `cat`, or display secret values — not in chat, logs, commits, or files. When checking a variable exists, show the name only.
- **Redact command output that touches secrets.** Library errors can echo connection strings. Pipe such commands through `sed -E 's#postgres(ql)?://[^ "]*#<redacted>#g'` (or equivalent) and never print raw error objects in scripts.
- **Never** commit `.env` or any `.env.*` file except `.env.example` (names only, no values). Check `git status` before every commit.
- **Never** hardcode a secret in source code.
- **Ask the owner before** anything destructive or costly: dropping/resetting database tables, deleting branches or deployments, changing production env vars, enabling paid features, adding a custom domain.
- Cloudflare R2 (object storage) is **not active** — no payment method. Don't build features that need it until the owner says so.

### Env files
This folder has only `.env.local` (and later `.env.tools` for the bot token). The service tokens (GitHub, Vercel, Neon)
live in `../trainingRepository/.env.tools`: load them from there inside the command (`node --env-file=../trainingRepository/.env.tools …`).

| File | Holds | Who reads it |
|---|---|---|
| `.env.local` | App runtime vars (`DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `RESEND_API_KEY` — sending-only) | The Next.js app |
| `.env.tools` | Admin credentials (`DATABASE_ADMIN_URL`, `NEON_TOKEN`, `GITHUB_TOKEN`, `VERCEL_TOKEN`, Cloudflare) | Claude only, for managing services |
| `.env.example` | Variable **names** only | Committed; documents what's needed |

Admin tokens **never** go into Vercel env vars or the app. Least privilege: the app gets only what it needs to run.

### How Claude reaches each service
| Service | Access | Scope / notes |
|---|---|---|
| GitHub | `GITHUB_TOKEN` (fine-grained, in trainingRepository's `.env.tools`) | Can push to Luukcii/HAFW, Luukcii/God (vault) and Luukcii/trainingRepository |
| Vercel | `VERCEL_TOKEN` (CLI/API) + Vercel MCP (OAuth) | Project `faction-war` (`prj_9eVF9mQ7CE1TLYRqKCTxKywe2gqr`), team `training-d2d4`. MCP writes need human confirmation |
| Neon | `NEON_TOKEN` (API) + `DATABASE_ADMIN_URL` (SQL) | Token scoped to project `frosty-star-85010882` |
| Resend | Resend MCP (OAuth) | Account management only. **Never create API keys via MCP** — the key would appear in tool output; the owner creates keys in the dashboard |
| Cloudflare | R2 keys in `.env.tools` | Inactive (no payment method) |

Plugins (user scope): `vercel-plugin@vercel`, `resend@anthropic-plugin-directory`. The Claude Code CLI isn't on PATH; it lives at `%USERPROFILE%\.vscode\extensions\anthropic.claude-code-*\resources\native-binary\claude.exe`.

To use a token in a command, load it from the file inside the command (`node --env-file=.env.tools …`, or parse into a shell variable and `unset` after). Never put a token value on a command line you echo, in a URL you print, or in git config.

### Database roles (Neon project `frosty-star-85010882`, branch `br-calm-voice-b5qa0ek3`)
| Role | Can | Used by |
|---|---|---|
| `app_user` | Read/write rows only (SELECT/INSERT/UPDATE/DELETE) | The app, via `DATABASE_URL` (pooled) |
| `neondb_owner` | Everything (create/alter/drop) | Migrations only, via `DATABASE_ADMIN_URL` |

New tables created by `neondb_owner` automatically grant row access to `app_user` (default privileges). Never give the app the owner URL. `NEON_TOKEN` is scoped to this one project.

---


---

## 5. Stack and structure

Same stack as the training site: Next.js 16 (App Router, `cacheComponents`) + TypeScript, Tailwind, Neon Postgres via Drizzle,
Better Auth (username + password, no public signup), Vercel. Plus `@anthropic-ai/sdk` for God and Odin's answers.

```
src/
  app/
    page.tsx             # "/" → redirects to /war
    war/                 # every page: map, rules, factions, staff, login, join, admin (Max only)
    api/auth/[...all]/   # Better Auth
    api/discord/         # God's doorbell: every Discord command arrives here, signature-checked
    api/war/state/       # live war state for the map (logged-in only)
  components/war/        # war UI; admin/WarStaffPanel (roles and badges)
  content/war/           # the rules as data (mirrors the Hardset Register)
  lib/discord/           # God: commands, handling, ask.ts (God/Odin AI), voice.ts (every line he says)
  lib/war/               # war state, record.ts (every change + log line), accounts, roles, staff
  lib/db/                # Drizzle client + schema.ts (a COPY of trainingRepository's)
  proxy.ts               # optimistic /war/admin redirect (convenience, not protection)
```

- **One database, two sites.** This site and the training site use the same Neon database and the same `user` table.
  **Migrations are made only in trainingRepository** (it has the `drizzle/` history). To change a table: change
  `schema.ts` there, `npm run db:generate` + `npm run db:migrate` there, then copy `schema.ts` (and `social-schema.ts`) here.
- **Logins are separate per site:** each has its own `BETTER_AUTH_SECRET` and URL; Max logs in on each.
- War accounts (player / mod / tech) are blocked from the members' site by `getUser()` in trainingRepository. Keep that.
- Read the bundled docs in `node_modules/next/dist/docs/` before using an unfamiliar Next.js API.
- Server Components by default; `"use client"` only for interactivity. One component, one job.

---

## 6. Security rules (non-negotiable)

- **Check auth on the server, every time.** Every admin page, Server Action, and API route verifies the session itself. Proxy/middleware redirects are convenience, not protection.
- **No public signup.** Keep `disableSignUp` (or equivalent) on.
- **Validate all input** on the server (Zod). Never trust the browser.
- **No secrets in client code.** Anything prefixed `NEXT_PUBLIC_` is public. Never put a secret there.
- **Parameterized queries only** (Drizzle does this). Never build SQL from strings.
- **Generic login errors.** "Invalid email or password" — never reveal which part was wrong.
- **Least privilege everywhere:** scoped tokens, restricted DB role, admin creds never in the app.
- **Security headers** live in `next.config.ts` (CSP, frame blocking, HSTS on Vercel). New external resources (fonts, images, scripts, APIs) must be self-hosted or explicitly added to the CSP; explain why when adding.
- **Dependencies:** run `npm audit` after installing. Known, accepted (15 Nov): 7 moderate, all one `minimatch` slow-down bug inside the lint tools (`typescript-eslint`, dev-only, never shipped; `npm audit fix` can't apply it yet). Revisit when typescript-eslint updates. Before every push also run `gitleaks git --staged --redact .` (secret scanner, v8.30.1). npm blocks package install scripts by default; don't approve them unless something breaks and you've said why.
- **Rotate on exposure.** If a secret ever appears in output, say so plainly and rotate it.
- **This repo is private, but treat it as if it might not stay so:** never commit a secret. trainingRepository is public.
- **Run `npm run build` before every push** — it catches type errors and broken pages.
- Name the threat when teaching a rule: *what would an attacker do if we skipped this?*

---


**Staff powers stop short of ownership.** Max owns the bot and the site. No staff power may reach `/war/admin`, roles or
badges, Max's account, the bot token, the Developer Portal team, hosting, the database or the API key. Nothing may show
publicly who the admin is or who runs the bot (all badges the same gold; Mod/Tech badges staff-only).

**This repo may be shared with war staff (read access).** Anything committed here, they can read. Owner-only notes,
the Hardset Register and Max's other projects live in his private vault repo **Luukcii/God** (local `../God`), never here.

---

## 7. Git workflow

- Commit and push to `main`: every push deploys https://faction-war-ha.vercel.app. Announce it each time.
- Before every push: `git status` (no secrets staged) and `npm run build` (passes).
- Authenticate per command with `GITHUB_TOKEN` from `../trainingRepository/.env.tools` via `GIT_CONFIG_COUNT`/`GIT_CONFIG_KEY_0`/`GIT_CONFIG_VALUE_0`
  (`http.https://github.com/.extraheader`), never stored in git config or shown.

## 8. Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local war site at http://localhost:3000 (redirects to /war) |
| `npm run build` | Production build; catches errors |
| `npm run lint` | Checks code for common mistakes |
| `npm run discord:register` | Sends God's command list to Discord (needs `.env.tools` with the bot token; Claude runs it) |

## 9. Current state (moved from trainingRepository's CLAUDE.md on 9 Nov)

- **Live:** https://faction-war-ha.vercel.app (Vercel project `faction-war`; "faction-war.vercel.app" was taken, so Max chose "-ha", 9 Nov).
  The training site's old `/war/*` links redirect here.
- **Vercel env vars (production):** `DATABASE_URL` (sensitive, app_user, same database), `BETTER_AUTH_SECRET` (sensitive, this site's own),
  `BETTER_AUTH_URL`. Not yet: `DISCORD_PUBLIC_KEY`, `DISCORD_GUILD_ID` (+ optional `WAR_STAFF_ROLE_ID`), `ANTHROPIC_API_KEY`.
- **Admin:** Max's account (display name "Merchant Devil Vaelith", username `devilvaelith`, badge "Chaos Coordinator").
  Logs in at `/war/login` with his username; `/war/admin` sets war accounts' roles and badges.
- **God runs the server too (9 Nov, Register decision 178):** announcements to a chosen channel, kingdom roles given when
  someone swears on the site, and `/mod` (timeout, kick, ban, unban, clear). So `DISCORD_BOT_TOKEN` now goes into Vercel
  (production, sensitive), not only `.env.tools`: a deliberate change, because God must act on his own. He asks Discord
  for only the permissions those jobs need (never Administrator; invite link in the bot guide). Guards: never acts on
  staff or moderators, kingdom roles must have no powers, every act logged three ways. Settings live in `war_setting`
  (`server:*`), set with `/warstaff channel` / `factionrole`. Welcome can't be automatic (no always-on bot): use
  Discord's welcome screen with the text in the bot guide.
- **Staff command log (Register decision 179):** `lib/discord/audit.ts` records every command staff type (lookups too) and refused attempts at `/warstaff` or `/mod`, in `staff_command`; shown on staff profiles (staff only) and in the `stafflog` channel. Never the text of a /war ask chat; never players' own commands.
- **Bot not connected yet.** The Discord Interactions Endpoint URL will be `https://faction-war-ha.vercel.app/api/discord/interactions`.
  Steps: `docs/faction-war-bot.md`.

- **Faction war (HAFW):** `/war` (Max's hand-lettered title from his Faction War project + Samurai / Berserkrs / Crusaders buttons), `/war/<slug>` per faction, `/war/login`, `/war/join`, `/war/rules`, `/war/rules/full`, `/war/map`. Rules in `src/content/war/` were checked line by line against the Hardset Register (through decision 169) on 8 Nov; if they ever disagree, the Register wins. **The bot is called God** (voice: plain, fatherly, gracious but stern, under the mods; every line in `src/lib/discord/voice.ts`). **War accounts:** a player types `/war join` in Discord → God makes the account (role `player`, tied to the Discord id) and privately gives a random password + link to `/war/join` → they enter Discord username + God's password there and may choose their own → pick a faction once (changes = staff, 600-Gold swap). `/war password` = new password + all sessions revoked. Better Auth `username` plugin, immutable. `war_join_token` table unused since 8 Nov (drop needs owner OK). `/warstaff ruling` logs mods' rulings; copy new ones into the Hardset Register each session. **`/war ask`** (Register decision 173): free questions answered with Claude (`lib/discord/ask.ts`), reading only the public rulebook (`lib/war/rulebook-text.ts`). Two voices (decision 174): **God** = Haiku (default), **Odin** = Opus (wise old wanderer, favours no kingdom; lines in `voice.ts` as `odin`); mods choose God/Odin/off with `/warstaff oscillate`. Free chat (decision 176): Reply button + text box continue a conversation (`god_chat` table, migration 0011: last 10 turns, deleted after 30 quiet minutes, owner-only); `/warstaff hush` silences one person; 15/hour per player, 40 staff, 300/day; `god_question` (migration 0010) stores usage only. **Dormant until the owner adds `ANTHROPIC_API_KEY`** (Console key + monthly spend limit) to Vercel production. Roles `player`, `mod`, `tech` (`lib/war/roles.ts`): `getUser()` returns null for all three, so the members' site stays invite-only; war pages use `getWarUser()`. **Mod mode:** Max promotes a war account to Mod or Tech on `/war/admin` (staff panel; can never touch admin/member accounts); staff see every faction, are listed at `/war/staff`, and each has a profile `/war/staff/<id>` whose record (their `war_event` rows, secret ones included) only staff see. **Titles** (`user.war_title`, migration 0012; list in `content/war/titles.ts`) are display only, set on the same panel: Owner / Head Human Resources / Chief Server Technician are public (Pope and Chaplain removed 9 Nov, decision 177); Tech / Faction Leader / Second in Command / Territory Owner are secret — logged-out visitors see only Max (badge "Chaos Coordinator"), the bots God & Odin, and public titles, with no hint of the rest. Staff page order: Owner, Head Human Resources, Max, Chief Server Technician, then the bots, then the rest (`topOrder` in `lib/war/staff.ts`). All badges are the same gold, and nothing marks who is admin; Mod/Tech badges show to staff only. `/warstaff hush` refuses staff targets. Badges for people who haven't joined yet wait in `war_setting` as `join_title:<discord username>` (`setTitleOnJoin()` in `lib/war/accounts.ts`; kept out of the public repo) and go on at `/war join`. **The war links to nothing on the home site** (own `WarHeader`/`WarFooter`, friends sidebar hidden on `/war`); only the home page links in (Work card). God's `/warstaff` accepts site Mods/Techs too (`isSiteWarStaff(discordId)` in `lib/war/accounts.ts`), as well as Discord's own staff roles. **Fog of war:** `scopeWarState()` in `lib/war/state.ts` filters every view (public = land + tiers; player = own kingdom; admin/mod/tech = all); the bot replies privately. Built-in `/update-user`, `/is-username-available`, `/change-email`, `/delete-user` are disabled (impersonation, probing). Migrations 0007 + 0008 applied 8 Nov. Bot still needs: Max's Developer Portal steps, Vercel env `DISCORD_PUBLIC_KEY` + `DISCORD_GUILD_ID` (+ optional `WAR_STAFF_ROLE_ID`), and `DISCORD_BOT_TOKEN`/`DISCORD_APPLICATION_ID`/`DISCORD_GUILD_ID` in `.env.tools` for `npm run discord:register`. Steps: `docs/faction-war-bot.md`.

