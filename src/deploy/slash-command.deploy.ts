import { REST, Routes } from "discord.js";
import { env } from "../config";
import { registerCommandTempo } from "../modules/callRecorder/commands/tempo.command";

const token = env.TOKEN;
const clientId = env.CLIENT_ID;
const guildId = env.GUILD_ID; // opcional: deploy instantâneo em 1 servidor



async function main() {    
    //comandos
    const commandTempo = await registerCommandTempo()
    //
    const commands = [
        commandTempo.data.toJSON()
    ];

    const rest = new REST({ version: "10" }).setToken(token);

    async function deploy() {
        if (guildId) {
            await rest.put(
            Routes.applicationGuildCommands(clientId, guildId),
            { body: commands }
            );
            console.log(`Deploy feito no servidor ${guildId} (${commands.length} comandos).`);
        return;
    }

    await rest.put(
        Routes.applicationCommands(clientId),
        { body: commands }
    );
    console.log(`Deploy global feito (${commands.length} comandos).`);
    }

    deploy().catch((err) => {
        console.error("Falha no deploy:", err);
        process.exit(1);
    });
}

main()