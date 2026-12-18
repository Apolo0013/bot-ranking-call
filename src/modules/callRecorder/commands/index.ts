import { registerCommandTempo } from './tempo.command'
//Importante lembrar que estamos fazendo isso para o BotClient ter acesso aos comandos do dominio indiretamente
export async function initCommand() {
    await registerCommandTempo() // Command /tempo
}