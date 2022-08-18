"use strict";

require("dotenv-flow").config();
const request = require(`request`);
const fs = require(`fs`);
const { Client } = require("discord.js-selfbot-v13");
const { guildID, deleteID, editID, errorID, attachmentsID, whitelist } = require("./config.json");

const client = new Client({ checkUpdate: false });

client.once("ready", () => {
	console.log(`logged in as ${client.user.tag} in ${client.guilds.cache.size} server(s).`);
	client.user.setPresence({ status: "invisible" });
	// for attachments
	if (!fs.existsSync("./temp")){
		fs.mkdirSync("./temp");
	}
});

client.on("messageCreate", message => {
	if (message.author) {
		if (message.author.bot) return;
		if (message.author.id === client.user.id) return;
	}
	if (!whitelist.includes(message.channel.id)) return;
	if (message.attachments.size === 0) return;
	let log = client.guilds.cache.get(guildID).channels.cache.get(attachmentsID);
	let now = new Date().toLocaleString("en-US", {timeZone: "America/New_York"});
	log.send(`Sent by ${message.author.tag}(${message.author.id}) in ${message.channel.name}(${message.channel.id}) at ${now} EST:`)
	.catch(e => {
		let errorlog = client.guilds.cache.get(guildID).channels.cache.get(errorID);
		errorlog.send(e);
	});
	message.attachments.forEach(async attachment => {
		await request.get(attachment.url)
		.on("error", console.error)
		.pipe(fs.createWriteStream("./temp/" + attachment.name));
		log.send(`${attachment.name} (${attachment.size / 1048576} MB)`);
		log.send({ files: [{
				attachment: "./temp/" + attachment.name,
				name: attachment.name
			}]
		}).then(() => {
			fs.unlinkSync("./temp/" + attachment.name);
		}).catch(e => {
			let errorlog = client.guilds.cache.get(guildID).channels.cache.get(errorID);
			errorlog.send(e);
		});
	});
});

client.on("messageDelete", message => {
	if (message.author) {
		if (message.author.bot) return;
		if (message.author.id === client.user.id) return;
	}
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
	if (oldMessage.author) {
		if (oldMessage.author.bot) return;
		if (oldMessage.author.id === client.user.id) return;
	}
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
