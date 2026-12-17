import {
    Client,
    ClientOptions,
    Collection,
    ChatInputCommandInteraction,
    SlashCommandBuilder,
    GatewayIntentBits
} from 'discord.js';
import { CallRecorder } from '../modules/callRecorder';


export class BotClient extends Client {

    constructor(options: ClientOptions) {
        super(options);
    }
}

export const client = new BotClient({
    intents: [
        GatewayIntentBits.Guilds,            // Obrigatória para o bot funcionar nos servidores e ver canais/cargos
        GatewayIntentBits.GuildVoiceStates,  // Obrigatória para detectar quem entra, sai, muta ou troca de call
    ],
    }
)

//Instancia que manipular cada Module, cada responsabilidade
export const callRecorder = new CallRecorder()