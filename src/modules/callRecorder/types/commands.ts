import { SlashCommandBuilder } from "discord.js"

export type DataSlashCommand = {
    data: SlashCommandBuilder,
    execute: () => Promise<void>
}