require("dotenv-flow").config();
const { Client, Intents } = require("discord.js");

const client = new Client({
	intents:["GUILDS", "GUILD_MESSAGES"]
});

const prefix = "hey geforce, ";

client.once("ready", () => {
	console.log("Ready!");
});

client.on("messageCreate", message => {
	if (message.author.bot) return;
	// message triggers
	// if (message.content.includes("x")) {
	// }
	if (message.content.includes("piss")) {
		message.channel.send("I'm taking the shit out of you!");
	}
	if (message.content.includes("tranny") || message.content.includes("transgender")) {
		message.channel.send("stop talking about this, you're making me too horny");
	}
	if (message.content.includes("<@993591106564534322>")) {
		message.channel.send("lol I think u meant to ping <@586258499164438528>");
	}
	if (message.content.includes("the teacher")) {
		message.channel.send("Lets just put it this way, she's an attractive looking teacher so clearly no one has ever hated her in the life. Then when I come along and start to \"state\" all the faults in a situation you can tell she has no idea what to do idk how else to put it. Honestly though I could punt this teacher across the classroom if I really shouted in her face she'd be shit scared. Thats how mad I am");
	}
	if (message.content.includes("bri'ish")) {
		message.channel.send("ah yew 'avin a laff, mate?");
	}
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
	}
});

client.login(process.env.CLIENT_TOKEN);
