require("dotenv-flow").config();
const { Client, Intents } = require("discord.js");
const { prefix } = require("./config.json");

const { trigger, response } = require("./responses.json");

const client = new Client({
	intents:["GUILDS", "GUILD_MESSAGES"]
});

client.once("ready", () => {
	console.log("ready");
	client.user.setPresence(
		{ 
			activities: [
				{
					name: "Minecraft" ,
					type: 'PLAYING' 
				}
			],
			status: "dnd"
		}
	)
});

client.on("messageCreate", message => {
	if (message.author.bot) return;
	// commands
	if (message.content.startsWith(prefix)) {
		const command = message.content.slice(prefix.length);

		switch (command) {
			case "wanna do a coding problem?":
				message.channel.send("Uhhhhh");
				break;
			case "wanna do a math problem?":
				message.channel.send("Uhhhhh");
				break;
			case "how long is it gonna take you to get cereal?":
				message.channel.send("43 minutes");
				break;
			default:
				message.channel.send("What? Are you stupid or something?");
		}
		return;
	}
	// message triggers
	for (let i = 0; i < trigger.length; i++) {
		if (trigger[i].some((element) => { return message.content.toLowerCase().includes(element); })) {
			message.channel.send(response[i]);
		}
	}
});

client.login(process.env.CLIENT_TOKEN);
