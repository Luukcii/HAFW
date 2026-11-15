# Faction War

The Holy Alliance Faction War website and God, its Discord bot. Private.

Built with Next.js, Tailwind, Neon Postgres and Better Auth. Live at https://faction-war-ha.vercel.app.

- `src/app/war/`: the war pages (map, rulebooks, factions, staff, login, sign-up, admin)
- `src/lib/discord/`: God (Discord commands, his and Odin's voices)
- `src/content/war/`: the rules as data, mirroring Max's Hardset Register

The database is shared with the training site (Luukcii/trainingRepository). **Table changes (migrations) are made
there only**; `src/lib/db/schema.ts` here is a copy of that one. Setup for the bot: `docs/faction-war-bot.md`.
