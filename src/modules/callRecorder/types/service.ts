export type ResultGetStateVoice = 
    "ENTRA_EM_CALL"     |
    "SAIU_DA_CALL"      |
    "TROCOU_DE_CALL"    |    
    "ERROR"

export interface OptionsAddUser {
    id_discord: string, // id do discor
    name: string,
    call_time: number // tempo total
}

export type OptionsSetTimeCall = {
    id_discord: string,
    timeTotal: number
}
