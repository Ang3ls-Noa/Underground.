import "dotenv/config";
import { createHmac, timingSafeEqual } from "node:crypto";
import { createServer } from "node:http";
import { blockedSenders, setSenderBlocked } from "./blocklist.mjs";
import "./bot.mjs";

const port = Number(process.env.PORT || 8787);
const origin = process.env.ALLOWED_ORIGIN;
const botToken = process.env.DISCORD_BOT_TOKEN;
const notifyUserId = process.env.DISCORD_NOTIFY_USER_ID;
const ipHashSecret = process.env.IP_HASH_SECRET;
const adminKey = process.env.ADMIN_KEY;
const trustProxy = process.env.TRUST_PROXY === "true";
const rateLimit = new Map();
const windowMs = 60 * 60 * 1000;
const maxPerWindow = 3;

for (const [name, value] of Object.entries({ origin, botToken, notifyUserId, ipHashSecret, adminKey })) {
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
}
if (ipHashSecret.length < 32) throw new Error("IP_HASH_SECRET must contain at least 32 characters.");

function sendJson(response, status, body, headers = {}) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    ...headers
  });
  response.end(JSON.stringify(body));
}

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Vary": "Origin"
  };
}

function readJson(request, limit = 10_000) {
  return new Promise((resolveBody, reject) => {
    let body = "";
    request.setEncoding("utf8");
    request.on("data", chunk => {
      body += chunk;
      if (Buffer.byteLength(body) > limit) {
        reject(Object.assign(new Error("Request too large"), { status: 413 }));
        request.destroy();
      }
    });
    request.on("end", () => {
      try { resolveBody(JSON.parse(body || "{}")); }
      catch { reject(Object.assign(new Error("Invalid JSON"), { status: 400 })); }
    });
    request.on("error", reject);
  });
}

function getSenderId(request) {
  const forwarded = trustProxy ? request.headers["x-forwarded-for"]?.split(",")[0]?.trim() : "";
  const address = forwarded || request.socket.remoteAddress || "unknown";
  return createHmac("sha256", ipHashSecret).update(address).digest("hex").slice(0, 16);
}

function allowedOrigin(request) {
  return request.headers.origin === origin;
}

function isAdmin(request) {
  const provided = Buffer.from(request.headers.authorization?.replace(/^Bearer\s+/i, "") || "");
  const expected = Buffer.from(adminKey);
  return provided.length === expected.length && timingSafeEqual(provided, expected);
}

async function sendToDiscord(senderId, message) {
  const safeMessage = message.replace(/@/g, "@\u200b").replace(/```/g, "\u0060\u200b\u0060\u200b\u0060");
  const quotedMessage = safeMessage.split(/\r?\n/).map(line => `> ${line}`).join("\n");
  const headers = {
    Authorization: `Bot ${botToken}`,
    "Content-Type": "application/json"
  };
  const channelResponse = await fetch("https://discord.com/api/v10/users/@me/channels", {
    method: "POST",
    headers,
    body: JSON.stringify({ recipient_id: notifyUserId })
  });
  if (!channelResponse.ok) {
    console.error(`Discord could not open the owner's DM (HTTP ${channelResponse.status}).`);
    throw new Error("Discord delivery failed");
  }
  const channel = await channelResponse.json();
  const content = `* A message fell from the Surface.\n* Sender SOUL: \`${senderId}\`\n\n${quotedMessage}`;
  const result = await fetch(`https://discord.com/api/v10/channels/${channel.id}/messages`, {
    method: "POST",
    headers,
    body: JSON.stringify({ content, allowed_mentions: { parse: [], users: [], roles: [] } })
  });
  if (!result.ok) {
    console.error(`Discord delivery failed with status ${result.status}.`);
    throw new Error("Discord delivery failed");
  }
}

const server = createServer(async (request, response) => {
  const headers = corsHeaders();
  if (request.method === "OPTIONS") {
    if (!allowedOrigin(request)) return sendJson(response, 403, { error: "Origin not allowed" });
    response.writeHead(204, headers);
    return response.end();
  }
  if (request.url === "/health" && request.method === "GET") {
    return sendJson(response, 200, { ok: true });
  }
  const authenticatedBlockRequest = request.url === "/api/blocks" && request.method === "POST" && isAdmin(request);
  if (!allowedOrigin(request) && !authenticatedBlockRequest) {
    return sendJson(response, 403, { error: "Origin not allowed" }, headers);
  }

  if (request.url === "/api/messages" && request.method === "POST") {
    try {
      const body = await readJson(request);
      const message = typeof body.message === "string" ? body.message.trim() : "";
      if (body.website) return sendJson(response, 202, { ok: true }, headers);
      if (!message || message.length > 1200) return sendJson(response, 400, { error: "Message must be between 1 and 1200 characters." }, headers);

      const senderId = getSenderId(request);
      if (blockedSenders.has(senderId)) return sendJson(response, 202, { ok: true }, headers);
      const now = Date.now();
      const recent = (rateLimit.get(senderId) || []).filter(timestamp => now - timestamp < windowMs);
      if (recent.length >= maxPerWindow) return sendJson(response, 429, { error: "Please wait before sending another message." }, headers);
      recent.push(now);
      rateLimit.set(senderId, recent);

      await sendToDiscord(senderId, message);
      return sendJson(response, 200, { ok: true }, headers);
    } catch (error) {
      if (error.status) return sendJson(response, error.status, { error: error.message }, headers);
      return sendJson(response, 502, { error: "Message delivery failed." }, headers);
    }
  }

  if (request.url === "/api/blocks" && request.method === "POST") {
    if (!isAdmin(request)) return sendJson(response, 401, { error: "Unauthorized" }, headers);
    try {
      const body = await readJson(request);
      if (typeof body.senderId !== "string" || !/^[a-f0-9]{16}$/.test(body.senderId) || typeof body.blocked !== "boolean") {
        return sendJson(response, 400, { error: "Provide a senderId and blocked boolean." }, headers);
      }
      await setSenderBlocked(body.senderId, body.blocked);
      return sendJson(response, 200, { ok: true, blocked: body.blocked }, headers);
    } catch {
      return sendJson(response, 500, { error: "Could not save the block list." }, headers);
    }
  }

  return sendJson(response, 404, { error: "Not found" }, headers);
});

server.listen(port, "0.0.0.0", () => console.log(`Message service listening on ${port}`));

process.on("SIGTERM", () => server.close(() => process.exit(0)));
process.on("SIGINT", () => server.close(() => process.exit(0)));
