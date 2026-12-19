import { client } from "../../../client";
import { registerCommandTempo } from './tempo.command'
//Importante lembrar que estamos fazendo isso para o BotClient ter acesso aos comandos do dominio indiretamente
/**
 *  Inicializador dos comandos do dominio `callRecorder`
*/
export async function initCommand() {
    await registerCommandTempo(client) // Command /tempo
}