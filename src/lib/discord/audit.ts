// The staff command log (Max, 9 Nov): every command staff type through God, lookups included, and anyone who
// tries a staff command without permission. Staff see it on each staff profile and in the staff-log channel.
// Players' own commands aren't logged, and the text of a /war ask chat is never stored. Server-only.
import { randomUUID } from "node:crypto";
import { desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { staffCommand } from "@/lib/db/schema";
import { botReady, postMessage } from "./api";
import { getChannel } from "./server";

type Option = { name: string; type: number; value?: string | number | boolean; options?: Option[] };
const USER = 6, CHANNEL = 7, ROLE = 8;

// The command as it was typed: "/war status kingdom: valdyruus". Backticks are stripped so nothing typed can
// break out of the code formatting in Discord.
export function describeCommand(data: { name?: string; options?: Option[] } | undefined) {
  const sub = data?.options?.[0];
  const parts = [`/${data?.name ?? "?"}`];
  if (sub) parts.push(sub.name);
  if (data?.name === "war" && sub?.name === "ask") return `${parts.join(" ")} (message not recorded)`;
  for (const o of sub?.options ?? []) {
    const v = String(o.value ?? "");
    const shown = o.type === USER ? `<@${v}>` : o.type === CHANNEL ? `<#${v}>` : o.type === ROLE ? `<@&${v}>` : v.slice(0, 120);
    parts.push(`${o.name}: ${shown}`);
  }
  return parts.join(" ").replace(/`/g, "'").slice(0, 600);
}

// Written to the database, then posted in the staff-log channel if the mods set one.
export async function recordStaffCommand(discordId: string, command: string, allowed: boolean) {
  await db.insert(staffCommand).values({ id: randomUUID(), discordId, command, allowed });
  const channel = botReady() ? await getChannel("stafflog") : null;
  if (channel) await postMessage(channel, allowed ? `⌨️ <@${discordId}> \`${command}\`` : `🚫 <@${discordId}> tried \`${command}\` (not staff)`);
}

// For a staff profile: what this person typed, newest first.
export async function listStaffCommands(discordId: string | null, limit = 50) {
  if (!discordId) return [];
  return db
    .select({ id: staffCommand.id, at: staffCommand.at, command: staffCommand.command, allowed: staffCommand.allowed })
    .from(staffCommand)
    .where(eq(staffCommand.discordId, discordId))
    .orderBy(desc(staffCommand.at))
    .limit(limit);
}
