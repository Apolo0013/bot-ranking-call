import { ChatInputCommandInteraction, SlashCommandBuilder } from "discord.js"

export type DataSlashCommand = {
    data: SlashCommandBuilder,
    execute: (e: ChatInputCommandInteraction) => Promise<void>
}