import { stringFormat } from "zod";


type ResultConvertMsInString = {
    finalTime: string,
    data: {
        days: number, // Dias
        hours: number, // Horas
        minutes: number, // Minutos
        seconds: number // Segundos
    }
}

/**
 *  Essa funcao genérica vai transformar ms em tempo real/visisvel
 *  @param { number } ms valor em ms para conversao
 *  @returns { ResultConvertMsInString } retorna 2 tipo de resultado, formato em tempo real e dados sobre a conversão.
*/
export function convertMsInString(ms: number): ResultConvertMsInString {
    const safeMs = Math.max(0, ms);
    // total de segundo
    const totalSeconds = Math.floor(safeMs / 1000);
    // dias restantes
    const days = Math.floor(totalSeconds / 86_400);
    const remAfterDays = totalSeconds % 86_400;
    // horas restantes
    const hours = Math.floor(remAfterDays / 3_600);
    const remAfterHours = remAfterDays % 3_600;
    // segundos restante e minutos
    const minutes = Math.floor(remAfterHours / 60);
    const seconds = remAfterHours % 60;

    let formatTime: Array<number> = []

    //so vai add se estive algo para mostrar
    if (days > 0) {
        formatTime.push(days)
    }
    if (hours > 0) {
        formatTime.push(hours)
    }
    if (minutes > 0) {
        formatTime.push(minutes)
    }
    formatTime.push(seconds)
    //formatando cada numero
    // 9 -> 09
    const formatTimeInString: string[] = formatTime
        .map(value => value > 9 ? String(value) : "0" + value)
    return {
        finalTime: formatTimeInString.join(":"),
        data: {
            days,
            hours,
            minutes,
            seconds
        }
    }
}