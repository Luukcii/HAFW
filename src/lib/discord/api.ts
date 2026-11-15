// God acting in the HAFW Discord server himself: posting, giving roles, moderating. Server-only.
// Uses the bot token (DISCORD_BOT_TOKEN), which lives only in Vercel's env vars and .env.tools, never in code
// or the browser. Everything here targets one server (DISCORD_GUILD_ID); ids are checked before they go into a URL.
// The bot gets only the Discord permissions these jobs need (see docs/faction-war-bot.md), never Administrator.

const API = "https://discord.com/api/v10";
const ID = /^\d{5,25}$/;

export const botReady = () => Boolean(process.env.DISCORD_BOT_TOKEN && process.env.DISCORD_GUILD_ID);
const guild = () => process.env.DISCORD_GUILD_ID ?? "";

export type Result = { ok: boolean; status: number };

// One request to Discord. Waits once if Discord says "slow down" (429). Never logs the token or a response body.
async function call(method: string, path: string, body?: unknown, reason?: string, retried = false): Promise<Result & { json?: unknown }> {
  const token = process.env.DISCORD_BOT_TOKEN;
  if (!token) return { ok: false, status: 0 };
  const res = await fetch(API + path, {
    method,
    headers: {
      Authorization: `Bot ${token}`,
      ...(body === undefined ? {} : { "content-type": "application/json" }),
      // Shows in Discord's own audit log, so every action God takes there says who asked and why.
      ...(reason ? { "X-Audit-Log-Reason": encodeURIComponent(reason.slice(0, 400)) } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (res.status === 429 && !retried) {
    const wait = Math.min(Number((await res.json().catch(() => ({})) as { retry_after?: number }).retry_after ?? 1), 5);
    await new Promise((r) => setTimeout(r, wait * 1000));
    return call(method, path, body, reason, true);
  }
  if (!res.ok) console.error("discord api:", method, path.replace(/\d{5,25}/g, ":id"), res.status);
  const json = res.ok && res.status !== 204 ? await res.json().catch(() => undefined) : undefined;
  return { ok: res.ok, status: res.status, json };
}

const ids = (...values: string[]) => values.every((v) => ID.test(v)) && ID.test(guild());

// Posts in a channel of ours. Mentions off: nothing God posts can ping @everyone or a role.
export async function postMessage(channelId: string, content: string, embeds: object[] = []): Promise<Result> {
  if (!ids(channelId)) return { ok: false, status: 0 };
  return call("POST", `/channels/${channelId}/messages`, { content: content.slice(0, 2000), embeds, allowed_mentions: { parse: [] } });
}

export async function addRole(userId: string, roleId: string, reason: string): Promise<Result> {
  if (!ids(userId, roleId)) return { ok: false, status: 0 };
  return call("PUT", `/guilds/${guild()}/members/${userId}/roles/${roleId}`, undefined, reason);
}

export async function removeRole(userId: string, roleId: string, reason: string): Promise<Result> {
  if (!ids(userId, roleId)) return { ok: false, status: 0 };
  return call("DELETE", `/guilds/${guild()}/members/${userId}/roles/${roleId}`, undefined, reason);
}

// Moderation. Discord itself also refuses to act on anyone whose top role is above the bot's.
export async function timeoutMember(userId: string, minutes: number, reason: string): Promise<Result> {
  if (!ids(userId)) return { ok: false, status: 0 };
  const until = minutes > 0 ? new Date(Date.now() + minutes * 60_000).toISOString() : null; // 0 = lift the timeout
  return call("PATCH", `/guilds/${guild()}/members/${userId}`, { communication_disabled_until: until }, reason);
}

export async function kickMember(userId: string, reason: string): Promise<Result> {
  if (!ids(userId)) return { ok: false, status: 0 };
  return call("DELETE", `/guilds/${guild()}/members/${userId}`, undefined, reason);
}

export async function banMember(userId: string, deleteDays: number, reason: string): Promise<Result> {
  if (!ids(userId)) return { ok: false, status: 0 };
  return call("PUT", `/guilds/${guild()}/bans/${userId}`, { delete_message_seconds: Math.round(deleteDays * 86_400) }, reason);
}

export async function unbanMember(userId: string, reason: string): Promise<Result> {
  if (!ids(userId)) return { ok: false, status: 0 };
  return call("DELETE", `/guilds/${guild()}/bans/${userId}`, undefined, reason);
}

// Deletes the last `count` messages in a channel (Discord only bulk-deletes messages under 14 days old).
export async function clearMessages(channelId: string, count: number, reason: string): Promise<Result & { deleted: number }> {
  if (!ids(channelId)) return { ok: false, status: 0, deleted: 0 };
  const list = await call("GET", `/channels/${channelId}/messages?limit=${Math.min(Math.max(count, 1), 100)}`);
  const cutoff = Date.now() - 13.9 * 86_400_000;
  const messages = ((list.json as { id: string; timestamp: string }[] | undefined) ?? []).filter((m) => Date.parse(m.timestamp) > cutoff).map((m) => m.id);
  if (messages.length === 0) return { ok: list.ok, status: list.status, deleted: 0 };
  const res =
    messages.length === 1
      ? await call("DELETE", `/channels/${channelId}/messages/${messages[0]}`, undefined, reason)
      : await call("POST", `/channels/${channelId}/messages/bulk-delete`, { messages }, reason);
  return { ok: res.ok, status: res.status, deleted: res.ok ? messages.length : 0 };
}
