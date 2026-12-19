import { client } from "../client";

client.on("interactionCreate", async (interaction) => {
    if (interaction.isChatInputCommand()) {
        // Nome do comando
        const commandName = interaction.commandName
        // pegando os comandos registrar juntamente com execute dentro dele.
        const commands = client.getCommands()
        // pegando o exercutavel do commando
        // Exemplo: {tempo: {data:..., execute: () => void}} commandName = 'tempo' 
        const data = commands.get(commandName)
        if (data) {
            await data.execute(interaction).catch((err) => {
                console.log(`COMANDO \`${commandName}\` DEU ERROR`)
                console.error(err)
            })
        }
    }
})