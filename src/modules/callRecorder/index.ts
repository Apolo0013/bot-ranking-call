import { GuildMember, VoiceState } from "discord.js"
import { getStateVoice, addUserInDb, setTimeCallUser } from "./service/callRecorder.service"
import { UserOnCall } from "./types"
import { callRecorderRepository } from "./callRecorder.repository"

export class CallRecorder {
    // Essa Lista vai os estado de voice dos usuario em call.
    public usersOnCall = new Map<string, UserOnCall>()
    
    /**
        * Funcao chamada quando o estado de voicestate mudar, tem como funcao receber o evento
        @param { VoiceState } b // canal anterior
        @param { VoiceState } f // canal agora
    */
    public async EventVoiceState(b: VoiceState, f: VoiceState) {
        const member = b.member ?? f.member
        if (!member || member.user.bot) return // nao pode entrar bot
        const id = member.id // id do
        //ids dos canais
        const before = b.channelId
        const after = f.channelId
        // Ignora mute, deaf, stream ou câmera no mesmo canal
        if (before == after) return;
        //registrando o mesmo, se existi nao vai duplicar, por causa do Map<>
        await this.registerUser(member) // registrando o usuario
        const state = getStateVoice(before, after) 
        switch (state) {
            case "ENTRA_EM_CALL":
                await this.joinedCall(id)
                break
            case "SAIU_DA_CALL":
                await this.leaveCall(id) /// tava sem await
                break
            case "TROCOU_DE_CALL":
                break
            case "ERROR": 
                break
        }
    }

    /**
        * Vai manipular {@link UserOnCall} coloca setando inicio de tempo adentrado na call
        * @param { string } id ID do usuario
    */
    private async joinedCall(id: string) {
        const data = await callRecorderRepository.getAllUsers()
        if (!this.usersOnCall.get(id)) return // caso ele nao exista
        const now = Date.now() // pegando a hora que ele entrou
        console.log("NOW EM ENTRA CALL: " + now)
        this.usersOnCall.set(id,
            {
                ...this.usersOnCall.get(id)!,
                joinedCall: now
            }
        )
    }

    /**
        * Vai manipular {@link UserOnCall} colocando o tempo final e pegar o resultado final do tempo em call
        * @param { string } id ID do usuario
    */
    private async leaveCall(id: string) {
        const data = this.usersOnCall.get(id)
        if (!data || !data.joinedCall) return // caso nao exista.
        const joinedCall = data.joinedCall
        const now = Date.now() // tempo atual
        const timeTotal = now - joinedCall // tempo total na call
        //excluir ele da lista temporaria
        this.usersOnCall.delete(id)
        /*
        console.log(data)
        console.log("JOINED: " + joinedCall)
        console.log("NOW: " + now)
        console.log("TIME TOTAL: "+ timeTotal)
        console.log("ADD: " + timeTotal)
        */
        //
        //agregar ao banco de dados
        await setTimeCallUser({
            id_discord: id,
            timeTotal: timeTotal
        })
    }


    /**
        *  Vai registrar o usuario na variavel temporaria, tempo vida `time run`
        *  @param { GuildMember } member
    */
    private async registerUser(member: GuildMember) {
        if (this.usersOnCall.get(member.id)) return // caso exista
        console.log(this.usersOnCall)
        console.log("REGISTRANDO: " + member.user.username)
        //add na lista temporaria
        this.usersOnCall.set(
            member.id,
            {
                id_discord: member.id,
                joinedCall: null,
                name: member.user.username
            }
        )
        //add na db
        await addUserInDb(member)
    }
}