"use strict";

require("dotenv-flow").config();
const { Client } = require("discord.js-selfbot-v13");
const { guildID, deleteID, editID, whitelist } = require("./config.json");

const client = new Client({ checkUpdate: false });

let editlog, deletelog;
client.once("ready", () => {
	console.log(`logged in as ${client.user.tag} in ${client.guilds.cache.size} server(s).`);
	client.user.setPresence({ status: "invisible" });
	editlog = client.guilds.cache.get(guildID).channels.cache.get(editID);
	deletelog = client.guilds.cache.get(guildID).channels.cache.get(deleteID);
});

client.on("messageDelete", message => {
	if (message.author.bot) return;
	if (!whitelist.includes(message.channel.id)) return;
	if (!message.content || message.content.length > 1800) return;
	let now = new Date().toLocaleString("en-US", {timeZone: "America/New_York"});
	deletelog.send(`Deleted by ${message.author.tag}(${message.author.id}) in ${message.channel.name}(${message.channel.id}) at ${now} EST: ${message.content}`);
});

client.on("messageUpdate", (oldMessage, newMessage) => {
	if (oldMessage.author.bot) return;
	if (!whitelist.includes(oldMessage.channel.id)) return;
	if (!oldMessage.content || oldMessage.content.length > 800 || !newMessage.content || newMessage.content.length > 800) return;
	let now = new Date().toLocaleString("en-US", {timeZone: "America/New_York"});
	editlog.send(`Edited by ${oldMessage.author.tag}(${oldMessage.author.id}) in ${oldMessage.channel.name}(${oldMessage.channel.id}) at ${now} EST:\nOld Message: ${oldMessage.content}\nNew Message:\n${newMessage.content}`);
});

client.login(process.env.CLIENT_TOKEN);
