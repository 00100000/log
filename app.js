require("dotenv-flow").config();
const { Client, Intents } = require("discord.js");
const { prefix } = require("./config.json");

const { response } = require("./responses.json");

const client = new Client({
	intents:["GUILDS", "GUILD_MESSAGES"]
});

client.once("ready", () => {
	console.log(`logged in as ${client.user.tag} in ${client.guilds.cache.size} server(s).`);
	client.user.setPresence(
		{ 
			status: "invisible"
		}
	)
});

client.on("messageCreate", message => {
	if (message.author.bot) return;
	console.log(`${message.author.tag} sent ${message.content} in ${message.guild.name}`);
	message.channel.send(response[Math.floor(Math.random() * response.length)]);

});

client.login(process.env.CLIENT_TOKEN);
