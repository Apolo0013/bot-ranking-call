import { SlashCommandBuilder } from "discord.js";
import { DataSlashCommand } from "../types/commands";
import { client } from "../../../client";

export async function registerCommandTempo(): Promise<DataSlashCommand> {
    const name = 'tempo'

    const tempoCommand: DataSlashCommand = {
        data: new SlashCommandBuilder()
            .setName("tempo")
            .setDescription("Mostra o tempo acumulado em call")
        ,
        execute: async () => {
            console.log('fodasi')
        }
    }
    console.log("CHAMADO")
    //ADD o comando no bot
    client.addCommand(name, tempoCommand)
    return tempoCommand
}