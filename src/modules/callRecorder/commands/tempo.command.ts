import { SlashCommandBuilder } from "discord.js";
import { DataSlashCommand } from "../types/commands";
import { BotClient } from "../../../client";
import { getUserTimeTotal } from "../service/callRecorder.service";


const name = 'tempo'

export const tempoCommand: DataSlashCommand = {
    data: new SlashCommandBuilder()
        .setName("tempo")
        .setDescription("Mostra o tempo acumulado em call")
    ,
    execute: async (interaction) => {
        const content = await getUserTimeTotal(interaction.user.id)
        await interaction.reply(content)
    }
}

/**
 *  Essa funcao vai registrar e retorna dados do comando
 *  @return { Promise<DataSlashCommand> }
*/
export async function registerCommandTempo(client?: BotClient): Promise<DataSlashCommand> {
    //ADD o comando no bot
    if (client) client.addCommand(name, tempoCommand)
    return tempoCommand
}