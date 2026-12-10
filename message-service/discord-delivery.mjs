import { makeUndertaleTextGif } from "./textbox-gif.mjs";

const botToken = process.env.DISCORD_BOT_TOKEN;
const ownerId = process.env.DISCORD_NOTIFY_USER_ID;

export async function sendUndertaleDm(senderId, message) {
  const gif = await makeUndertaleTextGif(message);
  const headers = { Authorization: `Bot ${botToken}` };
  const channelResponse = await fetch("https://discord.com/api/v10/users/@me/channels", {
    method: "POST",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify({ recipient_id: ownerId })
  });
  if (!channelResponse.ok) {
    console.error(`Discord could not open the owner's DM (HTTP ${channelResponse.status}).`);
    throw new Error("Discord delivery failed");
  }
  const channel = await channelResponse.json();

  const form = new FormData();
  form.append("payload_json", JSON.stringify({
    content: `* A message fell from the Surface.\n* Sender SOUL: \`${senderId}\``,
    allowed_mentions: { parse: [], users: [], roles: [] }
  }));
  form.append("files[0]", new Blob([gif], { type: "image/gif" }), "undertale-message.gif");

  const result = await fetch(`https://discord.com/api/v10/channels/${channel.id}/messages`, {
    method: "POST",
    headers,
    body: form
  });
  if (!result.ok) {
    console.error(`Discord delivery failed with status ${result.status}.`);
    throw new Error("Discord delivery failed");
  }
}
