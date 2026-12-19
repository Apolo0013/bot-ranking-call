import { GuildMember, ReactionUserManager } from "discord.js"
import { OptionsSetTimeCall, ResultGetStateVoice } from "../types/service"
import { callRecorderRepository } from "../repositories/callRecorder.repository"
import { convertMsInString } from "../../../shared/utils"

/**
 *  Essa funcao vai pegar o estado atual do playeer, beseada nos estados antes e depois
 *  @param {string | null} before // canal de antes
 *  @param {string | null} after  // canal depois
*/
export function getStateVoice(before: string | null, after: string | null): ResultGetStateVoice {
    if (!before && after) {
        return 'ENTRA_EM_CALL'
    }
    else if (before && after) {
        return 'TROCOU_DE_CALL'
    }
    else if (before && !after) {
        return 'SAIU_DA_CALL'
    }
    //POR ALGUM MOTIVO NAO ATENDER AS CONDICAO DE CIMA
    else {
        return 'ERROR'
    }
}


/**
    * Essa funcao vai add o usuario dentro do banco de dados
    @param { GuildMember } member
*/
export async function addUserInDb(member: GuildMember) {
    const id = member.id
    const existUser = await callRecorderRepository.userExist(id) // este usuario ja existi?
    if (existUser) return
    await callRecorderRepository.addUser({
        name: member.user.username, // Nome do usuario
        call_time: 0, // 0ms padrao
        id_discord: id // id do usuario
    })
}



/**
    * Essa funcao vai add+ agregar os o tempo na call para o usuario
    * @param { OptionsSetTimeCall } options ID do discord o usuario
*/
export async function setTimeCallUser(options: OptionsSetTimeCall) {
    if (!await callRecorderRepository.userExist(options.id_discord)) return
    await callRecorderRepository.setCallTimeUser(options)
}


/**
    * Essa funcao vai retorna o tempo total do usuario dentro da call
    * @param { string } id_discord ID do usuario do discord
*/
export async function getUserTimeTotal(id_discord: string): Promise<string>  {
    // pegar dados do usuario por id
    const dataUser = await callRecorderRepository.getDataUser(id_discord)
    // caso retorno nulo
    if (!dataUser) return ''
    const formatTime = convertMsInString(dataUser.call_time)
    return formatTime.finalTime
}       