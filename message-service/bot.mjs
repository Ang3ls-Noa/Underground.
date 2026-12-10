import {
  ActivityType,
  Client,
  Events,
  GatewayIntentBits,
  MessageFlags,
  REST,
  Routes,
  SlashCommandBuilder
} from "discord.js";
import { blockedSenders, setSenderBlocked } from "./blocklist.mjs";
import { sendUndertaleDm } from "./discord-delivery.mjs";

const token = process.env.DISCORD_BOT_TOKEN;
const applicationId = process.env.DISCORD_APPLICATION_ID;
const guildId = process.env.DISCORD_GUILD_ID;
const ownerId = process.env.DISCORD_NOTIFY_USER_ID;

for (const [name, value] of Object.entries({ token, applicationId, guildId, ownerId })) {
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
}

const commands = [
  new SlashCommandBuilder()
    .setName("block")
    .setDescription("Refuse any more messages from a sender soul.")
    .addStringOption(option => option
      .setName("sender_id")
      .setDescription("The 16-character sender ID shown with their message.")
      .setMinLength(16)
      .setMaxLength(16)
      .setRequired(true)),
  new SlashCommandBuilder()
    .setName("unblock")
    .setDescription("Let a blocked sender soul reach you again.")
    .addStringOption(option => option
      .setName("sender_id")
      .setDescription("The 16-character sender ID to release.")
      .setMinLength(16)
      .setMaxLength(16)
      .setRequired(true)),
  new SlashCommandBuilder()
    .setName("help")
    .setDescription("Show the bot's commands."),
  new SlashCommandBuilder()
    .setName("test")
    .setDescription("Send a sample textbox GIF to your DMs.")
    .addStringOption(option => option
      .setName("message")
      .setDescription("The sample dialogue to render.")
      .setMaxLength(1200)
      .setRequired(true))
].map(command => command.toJSON());

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once(Events.ClientReady, async readyClient => {
  try {
    const rest = new REST({ version: "10" }).setToken(token);
    await rest.put(Routes.applicationGuildCommands(applicationId, guildId), { body: commands });
    readyClient.user.setPresence({
      activities: [{ name: "the Surface", type: ActivityType.Watching }],
      status: "online"
    });
    console.log("Underground message bot is ready.");
  } catch (error) {
    console.error("Could not register the bot's server commands.", error);
  }
});

client.on(Events.InteractionCreate, async interaction => {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.user.id !== ownerId) {
    return interaction.reply({
      content: "* Only the human who owns this timeline can use that command.",
      flags: MessageFlags.Ephemeral
    });
  }

  if (interaction.commandName === "help") {
    return interaction.reply({
      content: "* `/test message` — send a sample textbox GIF to your DMs (sender ID 0).\n* `/block sender_id` — refuse messages from that sender.\n* `/unblock sender_id` — let them through again.",
      flags: MessageFlags.Ephemeral
    });
  }

  if (interaction.commandName === "test") {
    const message = interaction.options.getString("message", true).trim();
    if (!message) return interaction.reply({ content: "* Put some dialogue in the textbox first.", flags: MessageFlags.Ephemeral });
    await interaction.deferReply({ flags: MessageFlags.Ephemeral });
    try {
      await sendUndertaleDm("0", message);
      return interaction.editReply("* The sample soul has been delivered to your DMs.");
    } catch {
      return interaction.editReply("* The test message couldn't reach your DMs. Check your bot setup and message service logs.");
    }
  }

  const senderId = interaction.options.getString("sender_id", true).toLowerCase();
  if (!/^[a-f0-9]{16}$/.test(senderId)) {
    return interaction.reply({ content: "* That soul ID doesn't look right. It should be 16 hex characters.", flags: MessageFlags.Ephemeral });
  }

  const shouldBlock = interaction.commandName === "block";
  if (Boolean(blockedSenders.has(senderId)) === shouldBlock) {
    return interaction.reply({
      content: shouldBlock ? "* That sender is already sealed away." : "* That sender is already free to pass.",
      flags: MessageFlags.Ephemeral
    });
  }

  try {
    await setSenderBlocked(senderId, shouldBlock);
    return interaction.reply({
      content: shouldBlock ? "* Their path to your inbox is sealed." : "* Their path to your inbox is open again.",
      flags: MessageFlags.Ephemeral
    });
  } catch {
    return interaction.reply({
      content: "* The save point failed. Check the bot's persistent storage and try again.",
      flags: MessageFlags.Ephemeral
    });
  }
});

client.login(token).catch(error => {
  console.error("The bot could not log in to Discord.", error);
  process.exit(1);
});
