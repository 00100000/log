require("dotenv-flow").config();
const { Client, Intents } = require("discord.js");
const { prefix } = require("./config.json");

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

// MESSAGE UTILS

function genHexString() {
	const hex = '0123456789abcdef';
	let output = '';
	for (let i = 0; i < 32; i++) {
		output += hex.charAt(Math.floor(Math.random() * hex.length));
	}
	return output;
}
// MESSAGE UTILS
client.on("messageCreate", message => {
	if (message.author.bot) return;
	console.log(`${message.author.tag} sent ${message.content} in ${message.guild.name}`);

	response = [
		`java.lang.ArrayIndexOutOfBoundsException: Index ${message.content.length} out of bounds for length ${message.content.length - 1}`,
		`java.lang.ClassNotFoundException: Class "DiscordAPI" not found`,
		`String cannot be converted to int`,
		`java.lang.NumberFormatException: For input string: "${message.content}"`
	]
	message.channel.send(`JAVACORD ERROR (Instance 0x${genHexString()}):\nException in thread "main" ${response[Math.floor(Math.random() * response.length)]}`);
});

client.login(process.env.CLIENT_TOKEN);
