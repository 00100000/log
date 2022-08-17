"use strict";

require("dotenv-flow").config();
const { Client } = require("discord.js-selfbot-v13");
const { guildID, deleteID, editID, errorID, whitelist } = require("./config.json");

const client = new Client({ checkUpdate: false });

client.once("ready", () => {
	console.log(`logged in as ${client.user.tag} in ${client.guilds.cache.size} server(s).`);
	client.user.setPresence({ status: "invisible" });
});

client.on("messageDelete", message => {
	if (message.author ? message.author.bot : false) return;
	if (!whitelist.includes(message.channel.id)) return;
	if (!message.content || message.content.length > 1800) return;
	let log = client.guilds.cache.get(guildID).channels.cache.get(deleteID);
	let now = new Date().toLocaleString("en-US", {timeZone: "America/New_York"});
	log.send(`Deleted by ${message.author.tag}(${message.author.id}) in ${message.channel.name}(${message.channel.id}) at ${now} EST:\n${message.content}`)
	.catch(e => {
		let errorlog = client.guilds.cache.get(guildID).channels.cache.get(errorID);
		errorlog.send(e);
	});
});

client.on("messageUpdate", (oldMessage, newMessage) => {
	if (oldMessage.author ? oldMessage.author.bot : false) return;
	if (!whitelist.includes(oldMessage.channel.id)) return;
	if (!oldMessage.content || oldMessage.content.length > 800 || !newMessage.content || newMessage.content.length > 800) return;
	let log = client.guilds.cache.get(guildID).channels.cache.get(editID);
	let now = new Date().toLocaleString("en-US", {timeZone: "America/New_York"});
	log.send(`Edited by ${oldMessage.author.tag}(${oldMessage.author.id}) in ${oldMessage.channel.name}(${oldMessage.channel.id}) at ${now} EST:\nOld Message:\n${oldMessage.content}\nNew Message:\n${newMessage.content}`)
	.catch(e => {
		let errorlog = client.guilds.cache.get(guildID).channels.cache.get(errorID);
		errorlog.send(e);
	});
});

client.login(process.env.CLIENT_TOKEN);
