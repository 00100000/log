"use strict";

require("dotenv-flow").config();
const { Client } = require("discord.js-selfbot-v13");
const { prefix } = require("./config.json");

const client = new Client({ checkUpdate: false });

client.once("ready", () => {
	console.log(`logged in as ${client.user.tag} in ${client.guilds.cache.size} server(s).`);
	// stuff
	let farm = client.guilds.cache.get("947333072007884820").channels.cache.get("1007807173893570600");
	// filters
	const filter = response => { return response.author.id === "993377695746498580" };

	function interact() {
		farm.send("*guess").then(() => {
			const initColl = farm.createMessageCollector({ filter, time: 60000 });

			initColl.on("collect", message => {
				if (message.content === "Guess a number between 1 - 1000") {
					// binary search
					let l = 1, r = 1000;
					let found = false;
					function bsearch() {
						let mid = Math.floor((l + r) / 2);
						farm.send("" + mid).then(() => {
							// bot response
							const bsearchColl = farm.createMessageCollector({ filter, time: 5000 });
							bsearchColl.on("collect", msg => {
								if (msg.content.includes("points")) {
									found = true;
									return;
								}
								if (msg.content.includes("Correctly")) {
									found = true;
								}
								else if (msg.content === "Guess Lower") r = mid - 1;
								else if (msg.content === "Guess Higher") l = mid + 1;
							});
							bsearchColl.on("end", msg => {
								if (!found && l <= r) bsearch();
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
