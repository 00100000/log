"use strict";

require("dotenv-flow").config();
const { Client } = require("discord.js-selfbot-v13");
const { guildID, channelID, botID } = require("./config.json");
//const { guildID, channelID, botID } = require("./testing.json");

const client = new Client({ checkUpdate: false });

client.once("ready", () => {
	console.log(`logged in as ${client.user.tag} in ${client.guilds.cache.size} server(s).`);
	// stuff
	let farm = client.guilds.cache.get(guildID).channels.cache.get(channelID);
	// filters
	const filter = response => { return response.author.id === botID };

	function interact() {
		farm.send("*guess").then(() => {
			const initColl = farm.createMessageCollector({ filter, time: 60000 });

			let searches = 0;
			initColl.on("collect", message => {
				if (message.content === "Guess a number between 1 - 1000") {
					// binary search
					let l = 1, r = 1000;
					function bsearch() {
						let mid = Math.floor((l + r) / 2);
						searches++;
						farm.send("" + mid).then(() => {
							// bot response
							const bsearchColl = farm.createMessageCollector({ filter, time: 5000 });
							bsearchColl.on("collect", msg => {
								if (msg.content.includes("Correctly")) l = r + 1;
								else if (msg.content === "Guess Lower") r = mid - 1;
								else if (msg.content === "Guess Higher") l = mid + 1;
							});
							bsearchColl.on("end", msg => {
								if (searches >= 20) client.destroy();
								if (l <= r) bsearch();
							});
						});
					}
					bsearch();
				}
			});
			initColl.on("end", message => { interact(); });
		});
	}
	interact();
});

client.login(process.env.CLIENT_TOKEN);
