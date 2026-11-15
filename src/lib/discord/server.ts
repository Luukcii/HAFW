// How God fits into the HAFW server, set by the mods in Discord (/warstaff channel, /warstaff factionrole):
// which channel gets announcements, which gets the moderation log, and which Discord role each kingdom has.
// Stored in war_setting ("server:…"). Server-only.
import { eq, like } from "drizzle-orm";
import { db } from "@/lib/db";
import { warSetting } from "@/lib/db/schema";
import { factionIds, type FactionId } from "@/content/war/map";
import { addRole, botReady, postMessage, removeRole } from "./api";

export const channelKinds = ["announcements", "modlog", "stafflog"] as const; // stafflog: every staff command (audit.ts)
export type ChannelKind = (typeof channelKinds)[number];

const key = {
  channel: (kind: ChannelKind) => `server:channel:${kind}`,
  role: (faction: FactionId) => `server:role:${faction}`,
};

async function read(k: string) {
  const [row] = await db.select({ value: warSetting.value }).from(warSetting).where(eq(warSetting.key, k));
  return row?.value ?? null;
}
async function write(k: string, value: string) {
  await db.insert(warSetting).values({ key: k, value }).onConflictDoUpdate({ target: warSetting.key, set: { value } });
}

export const getChannel = (kind: ChannelKind) => read(key.channel(kind));
export const setChannel = (kind: ChannelKind, channelId: string) => write(key.channel(kind), channelId);
export const setFactionRole = (faction: FactionId, roleId: string) => write(key.role(faction), roleId);

export async function serverSetup() {
  const rows = await db.select().from(warSetting).where(like(warSetting.key, "server:%"));
  const get = (k: string) => rows.find((r) => r.key === k)?.value ?? null;
  return {
    botReady: botReady(),
    channels: Object.fromEntries(channelKinds.map((k) => [k, get(key.channel(k))])) as Record<ChannelKind, string | null>,
    roles: Object.fromEntries(factionIds.map((f) => [f, get(key.role(f))])) as Record<FactionId, string | null>,
  };
}

// A kingdom's role must be a plain name tag. Any of these powers on it would be handed to every member of that
// kingdom: a mod could otherwise make "Svaroth" an admin role and then swear to Svaroth. So God refuses them.
const POWERS = [1, 2, 3, 4, 5, 7, 13, 27, 28, 29, 30, 33, 34, 40].reduce((all, bit) => all | (BigInt(1) << BigInt(bit)), BigInt(0));
// kick, ban, administrator, manage channels, manage server, audit log, manage messages, others' nicknames,
// manage roles, webhooks, expressions, events, threads, timeout members. ("Mention @everyone" is allowed: Discord
// turns it on for new roles by default; it's a nuisance, not a power, and God's own posts never ping anyway.)
export function isPlainRole(role: { id: string; permissions?: string; managed?: boolean }, guildId: string) {
  if (role.id === guildId || role.managed) return false; // @everyone, or a role owned by a bot or integration
  return (BigInt(role.permissions ?? "0") & POWERS) === BigInt(0);
}

// Posts in the announcements channel. Returns the channel it went to, or null (no channel set, the bot isn't
// connected, or Discord refused): the caller then replies in the channel where the command was typed instead.
export async function announce(content: string, embeds: object[] = []) {
  const channel = botReady() ? await getChannel("announcements") : null;
  if (!channel) return null;
  return (await postMessage(channel, content, embeds)).ok ? channel : null;
}

// The mods' own log: every moderation action, with who did it. Quietly skipped if not set up.
export async function modLog(content: string) {
  const channel = botReady() ? await getChannel("modlog") : null;
  if (channel) await postMessage(channel, content);
}

// Called when someone swears to a kingdom on the site: gives that kingdom's role, removes the other two.
// Never blocks the site: if Discord is unreachable, the faction choice still stands and a mod can fix the role.
export async function giveFactionRole(discordId: string | null, faction: FactionId) {
  if (!discordId || !botReady()) return false;
  try {
    const roles = await Promise.all(factionIds.map(async (f) => [f, await read(key.role(f))] as const));
    for (const [f, roleId] of roles) {
      if (!roleId) continue;
      if (f === faction) await addRole(discordId, roleId, `Swore to ${f} on the war site`);
      else await removeRole(discordId, roleId, `Swore to ${faction} on the war site`);
    }
    return true;
  } catch {
    console.error("faction role: Discord unreachable");
    return false;
  }
}
