import {
    Client,
    ClientOptions,
    GatewayIntentBits
} from 'discord.js';
//Instancia modules
import { CallRecorder } from '../modules/callRecorder/callRecorder';
//type
import type { DataSlashCommand } from '../modules/callRecorder/types/commands';


export class BotClient extends Client {
    /**
     *  Lista de comandos disponivel no bot
    */
    private readonly commands = new Map<string, DataSlashCommand>()

    constructor(options: ClientOptions) {
        super(options);
    }

    /**
     *  Essa funcao vai add uma funcao dentro da lista commands, responsavel por disponilizar para o projeto todo
     *  @param { string } name nome do comando
     *  @param { DataSlashCommand } data dados dos comando
    */
    public addCommand(name: string, data: DataSlashCommand) {
        this.commands.set(
            name,
            data
        )
    }

    /**
     *  Essa funcao vai retorna a lista de commandos disponivel
     *  @return { Map<string, DataSlashCommand> }
    */
    public getCommands(): Map<string, DataSlashCommand> {
        return this.commands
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
//Inicializar 
callRecorder.init()