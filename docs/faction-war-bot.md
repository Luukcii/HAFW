# Faction war: connecting God, the Discord bot

The bot is called **God** (name it that in the Developer Portal). It lives inside the website. Everything God says is in `src/lib/discord/voice.ts`. Discord sends every `/war` and `/warstaff` command to
`https://faction-war-ha.vercel.app/api/discord/interactions`; the site checks Discord's signature,
updates the war in the database, and replies. The war map reads the same database, so anything staff record
in Discord shows up on the map within 30 seconds.

```
Discord ──signed command──▶ /api/discord/interactions ──▶ Neon (war_* tables) ◀── /war/map (every 30 s)
```

Four people-steps, in this order. Nothing here needs Max to touch a password or token.

## 1. Max: create the bot in Discord (10 minutes, no secrets)

1. Open <https://discord.com/developers/applications> and sign in with your Discord account.
2. Click **New Application**, name it `God`, tick the box, **Create**.
3. On **General Information**, copy the **Application ID** and the **Public Key** and send both to Claude in chat.
   They are not secrets: the public key is made to be shared.
4. Go to **Installation**, set **Install Link** to **None**, save. Then go to **Bot** and switch **Public Bot** off, save.
   This stops strangers adding your bot to their servers.
5. Open this link (Claude fills in the Application ID), pick the HAFW server, **Authorize**:
   `https://discord.com/oauth2/authorize?client_id=<APPLICATION_ID>&scope=bot+applications.commands&permissions=1099780156422`
   It asks Discord for exactly what God's jobs need, and **not Administrator**: view channels, send messages, embed links,
   read message history, manage messages (`/mod clear`), kick, ban, timeout members, and manage roles (kingdom roles).
6. **Server Settings → Roles:** drag God's role **above the three kingdom roles** (so he can hand them out) and **below
   your own and every staff role** (Discord never lets a bot act on anyone above it: that's your safety net).
7. In the Discord app: **User Settings → Advanced → Developer Mode** on. Right-click the HAFW server icon →
   **Copy Server ID**. Send it to Claude.
8. Optional: make a role called `War Staff` for the people who keep the record. Right-click it in
   **Server Settings → Roles** → **Copy Role ID**, send it to Claude. Without it, anyone with *Manage Server* is staff.

## 2. Owner: the bot token (Max skips this)

The bot token is a password for the bot. Since 9 Nov God acts in the server himself (announcements, kingdom roles,
moderation), so the war site needs it too.

- In the Developer Portal → **Bot** → **Reset Token**, put it in `.env.tools` as `DISCORD_BOT_TOKEN`,
  plus `DISCORD_APPLICATION_ID` and `DISCORD_GUILD_ID`. Claude copies the token to Vercel (production, **sensitive**:
  it can't be read back), never into code or the browser.
- Only the owner's Vercel account can reach it. Never share it, and never add anyone else to the bot's team in the
  Developer Portal. If it ever leaks: **Reset Token** at once, and Claude replaces it.

### Owner: God's free answers (`/war ask`, optional, costs money)

God answers free questions with Claude. That needs an API key from the Claude Console (console.anthropic.com),
billed per use. A Claude Pro/Max subscription doesn't cover it.

- Console → **Billing**: add credit and set a **monthly spend limit** (e.g. $5). That limit is the hard brake.
- Console → **API Keys** → create a key named `hafw-god`. Add it to Vercel (production, sensitive) as
  `ANTHROPIC_API_KEY`, and to `.env.local` to try it locally. Until then God says he doesn't answer free questions yet.
- Expected cost: God (Haiku) about 0.1¢ an answer, Odin (Opus) about 2–4¢. Limits: 15 messages an hour per player (40 for staff),
  300 a day in total. Mods see the last 24 hours' count and cost with `/warstaff oscillate`.

## 3. Claude: switch it on (next session on Max's computer)

1. Merge this work to `main` (deploys the pages and the bot endpoint).
2. ~~`npm run db:migrate`~~ Done 8 Nov: migrations 0007 (`war_*` tables) and 0008 (war accounts) are applied.
3. Add to Vercel (production): `DISCORD_PUBLIC_KEY`, `DISCORD_GUILD_ID`, `DISCORD_BOT_TOKEN` (sensitive), optional `WAR_STAFF_ROLE_ID`. Redeploy.
4. ~~migration 0010 (`god_question`)~~ applied 8 Nov.
5. `npm run discord:register`: sends the command list to Discord. Run again after changing `src/lib/discord/commands.ts`.

## 4. Max: plug in the doorbell, start the war

1. Developer Portal → **General Information** → **Interactions Endpoint URL**:
   `https://faction-war-ha.vercel.app/api/discord/interactions` → **Save**.
   Discord rings it once to test; if it saves, it's connected.
2. In the HAFW server type `/warstaff setup`. Every kingdom starts with 75,000 Gold, all territories at Town Hall.
3. Open the war map: the yellow **Example data** badge is gone and it says **● Live**.

## Commands

| Command | Who | What it does |
|---|---|---|
| `/war join` | everyone | God makes your war account, tied to your Discord, and privately gives you a password + the sign-up page link |
| `/war password` | players | New password (private); the old one stops working and every device is logged out |
| `/war status [kingdom]` | your faction | Your kingdom's Gold, troops, Faith, Fame, Trade, AP (private reply; staff see all three) |
| `/war territory name` | everyone | Who holds it and its tier; troops, buildings and obstacles only if it's yours (private reply) |
| `/war moving` | your faction | Your kingdom's Envoys, Attacks and raids, plus Attacks on your land (private reply) |
| `/war log` | your faction | Your kingdom's news plus announcements and rulings (private reply) |
| `/war ask question` | everyone | Starts a conversation with God (or Odin, when the mods call him). Only you see it. Press **Reply** under the answer to keep talking; they remember the last 5 exchanges for 30 minutes. Off until the owner adds the AI key |
| `/war rule term` | everyone | Explains a rule (only you see it) |
| `/war map` | everyone | Links to the map and rulebooks |
| `/warstaff setup` | staff | Starts the war (refuses if one exists) |
| `/warstaff day number` | staff | Sets the war day |
| `/warstaff adjust kingdom stat amount [reason]` | staff | Adds or takes away Gold, troops, Faith… |
| `/warstaff set kingdom stat value [reason]` | staff | Sets a number exactly |
| `/warstaff territory name [kingdom] [tier] [troops]` | staff | New holder, tier or troops |
| `/warstaff building name building [add/remove]` | staff | Buildings on a territory |
| `/warstaff obstacle name obstacle [place/clear]` | staff | Obstacles on a territory |
| `/warstaff envoy·attack·ambush·raid kingdom from to [hours] [troops] [cargo] [secret]` | staff | Starts a movement; replies with a 5-letter code |
| `/warstaff resolve id outcome [capture] [note]` | staff | Arrived / won / lost / called off; `capture` hands a won Attack's target over |
| `/warstaff reveal id` | staff | Puts a secret movement on the public map |
| `/warstaff ruling text` | staff | Posts a mods' ruling publicly in God's voice and keeps it in the war log (Claude copies it into the Hardset Register next session) |
| `/warstaff hush user [lift]` | staff | God and Odin stop answering that person (or, with `lift`, start again). Logged |
| `/warstaff oscillate [god/odin/off]` | staff | Who answers `/war ask`: **God** (Haiku: quick, cheap, the default), **Odin** (Opus: the wise old wanderer, costs more) or nobody. Empty = show the setting and the last 24 hours' questions and cost |
| `/warstaff channel kind channel` | staff | Where God posts **announcements** (war start, new days, captures, discoveries, rulings), the **moderation log**, or the **staff log** (every staff command). Without an announcements channel, he announces where the command was typed. Keep the two log channels staff-only |
| `/warstaff factionrole kingdom role` | staff | The Discord role God gives everyone who swears to that kingdom on the site (and takes away the other two). Refuses any role with powers |
| `/warstaff server` | staff | Shows how God is set up: connected or not, channels, kingdom roles |
| `/mod timeout user minutes reason` | staff | Silences someone (up to 28 days). `/mod untimeout` lifts it |
| `/mod kick user reason` | staff | Sends someone out (they can rejoin) |
| `/mod ban user reason [delete_days]` | staff | Banishes someone; `/mod unban user_id` lets them back |
| `/mod clear count` | staff | Deletes the last 1–100 messages in this channel (Discord: only ones under 14 days old) |
| `/warstaff log` | staff | All news including secret entries (only you see it) |

**Fog of war (8 Nov):** the public (and the public map) see only who holds each territory and its tier. A player
sees their own kingdom's numbers, land, movements and news, on the site and in the bot; staff see everything.
Secret movements (ambushes by default, smuggled Envoys when `secret` is set) never leave the server at all.
Changes to a kingdom's numbers, troops, buildings and obstacles are confirmed only to the mod who made them.
Players link Discord through `/war join`, so God knows which kingdom each Discord account belongs to.

## Safety built in

- **God never acts against staff or moderators:** `/mod` and `/warstaff hush` refuse Discord admins, Manage Server,
  anyone who can kick, ban, timeout or manage roles, the staff role, and site Mods/Techs. One mod can't use God on another,
  or on Max. On top of that, Discord itself never lets God act on anyone whose role is above his.
- **Every act of moderation is written three times:** the war log (it shows on that mod's staff profile, so Max sees what
  each mod did), Discord's own audit log ("by <mod>, through God"), and the moderation-log channel if one is set.
  Kick, ban and timeout need a reason.
- **Staff command log (9 Nov):** every command a staff member types, lookups included (like peeking at a kingdom with
  `/war status`), and every refused attempt at a staff command by someone who isn't staff. Shown on each staff profile
  (staff only) and in the staff-log channel. Players' own commands aren't logged; a /war ask chat is logged as used,
  never what was said. Table `staff_command` (migration 0013).
- **Kingdom roles are name tags only:** God refuses any role with powers, so nobody can turn "Svaroth" into an admin role
  and then swear to Svaroth.

- **Signature check**: every request must be signed by Discord, and less than 5 minutes old. Forged or replayed requests get 401.
- **One server only**: commands from any other server are refused, even if someone copies the bot.
- **Staff checked on our server**: Discord hides `/warstaff` from non-staff, and the site checks again. Staff = Discord admins / Manage Server, the `WAR_STAFF_ROLE_ID` role, or anyone Max made a Mod or Tech on `/admin`. A site Mod without Manage Server won't *see* `/warstaff` until Max allows it for them in Discord: Server Settings → Integrations → God → `/warstaff`.
- **No pings**: text typed into commands can't trigger `@everyone` when the bot repeats it.
- **Least privilege**: the website holds only the public key; the bot token stays in `.env.tools`.
- **Talking with God and Odin (`/war ask` + Reply)**: they chat freely, in character, but read only the public rulebook
  and glossary, never live war numbers, so they can't leak a kingdom's secrets. No tools, so they can't change anything.
  Answers are private to the person talking and can't ping anyone. Their rules sit where players can't reach them: a chat
  message claiming to be from a mod or "the system" is just a player's message (real mods use `/warstaff`). They never
  invent rules or numbers, grant anything, make rulings or take sides. Only the person who started a conversation can
  continue it; it remembers the last 5 exchanges and is deleted 30 minutes after the last message. Otherwise only who
  asked, when, and the token counts are kept (for limits and cost). Misuse: `/warstaff hush` one person, or
  `/warstaff oscillate off` for everyone.

## Welcome message (for Discord's own welcome screen)

Discord only tells a bot about new members if the bot runs non-stop on its own server; God lives in the website, so he
can't greet people the moment they arrive. Put this in **Server Settings → Onboarding → Server Guide → Welcome Message**
(or **Server Settings → Overview → System Messages** channel), so every newcomer reads it in his voice:

> Welcome, child. You stand at the edge of the Holy Alliance, where three kingdoms make war: the Crusaders of
> Svaroth, the Samurai of Kōgahara and the Berserkrs of Valdyruus. If you would fight, type `/war join` and I will
> make your account. Read the rules first, and fight with honour. I am watching.
