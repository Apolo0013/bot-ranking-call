export type ResultGetStateVoice = 
    "ENTRA_EM_CALL"     |
    "SAIU_DA_CALL"      |
    "TROCOU_DE_CALL"    |    
    "ERROR"

    
export type UserOnCall = {
    id_discord: string, // ID do usuario dentro do discord
    name: string, // nome dele
    joinedCall: number | null// o tempo exato que ele entrou na call
}

export interface OptionsAddUser {
    id_discord: string, // id do discor
    name: string,
    call_time: number // tempo total
}

export type OptionsSetTimeCall = {
    id_discord: string,
    timeTotal: number
}
