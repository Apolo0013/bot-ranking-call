import { client } from "../client";

client.on("interactionCreate", (interaction) => {
    if (interaction.isChatInputCommand()) {
        console.log(interaction.commandName)
        const commands = client.getCommands()
        console.log(commands)
    }
})