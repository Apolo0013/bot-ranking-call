import { pool } from "../../repository/conection";
import { OptionsAddUser, OptionsSetTimeCall } from "./types";

type DataUserDB = {
    id: number,
    id_discord: string,
    name: string,
    call_time: number
}

//Esse Arquivo é especialmente para manipulacao do banco ded dados relacionada a este dominio
class CallRecorderRepository
{
    /**
        * Essa funcao vai fazer contato direto com DB, add o usuario no banco de dados
        * @param { OptionsAddUser } options
        *
     */
    public async addUser({ id_discord, call_time, name }: OptionsAddUser) {
        try {
            await pool.query(`
                INSERT INTO users (id_discord, name, call_time) 
                    VALUES ($1, $2, $3)
            `, [
                id_discord,
                name,
                call_time
            ])
        }
        catch (error) {
            console.log("RESPOSITORY: ERROR EM addUser")
            console.error(error)
        }
    }

    /**
        * Essa funcao vai verificar se existi algum usuario com id X, ou seja verificar se usuaria ja esta registrada.
        * @param { string } id_discord ID do usuario dentro do discord
    */
    public async userExist(id_discord: string): Promise<boolean> {
        try {
            const result = await pool.query(`
                SELECT * FROM users WHERE id_discord = $1
            ` , [id_discord])
            return result.rowCount ? result.rowCount >= 1 : false // sempre nunca sera +1, mas por garantia >= 1 ou maior que 1
        }
        catch (error) {
            console.log("REPOSITORY: ERROR EM userExist")
            console.error(error)
            return false
        }
    }


    /**
        * Essa funcao vai pegar dados do usuario de acordo com id dele, no caso id do discord
        * @param { string } id_discord 
    */
    public async getDataUser(id_discord: string): Promise<DataUserDB | null> {
        try {
            const result = await pool.query(`
                SELECT * FROM users WHERE id_discord = $1
            ` , [id_discord])
            return result.rows[0] as DataUserDB
        }
        catch (error) {
            return null
        }
    }

    /**
     *  Essa funcao vai pegar todos os usuarios
    */
    public async getAllUsers(): Promise<DataUserDB[]> {
        try {
            const result = await pool.query("SELECT * FROM users;")
            return result.rows as DataUserDB[]
        }
        catch (error) {
            console.log("REPOSITORY: ERROR EM getAllUsers")
            console.error(error)
            return []
        }
    }

    /**
        * Essa funcao vai set tempo em call_time no usuario
        * @param { string } id_discord ID do discord
        * @param { number } timeTotal o tempo que sera agregado
    */
    public async setCallTimeUser({ id_discord, timeTotal }: OptionsSetTimeCall) {
        console.log(timeTotal)
        try {
            const result = await pool.query(`
                UPDATE users
                SET call_time = call_time + $1
                WHERE id_discord = $2
                RETURNING id_discord
                `, [timeTotal, id_discord])
        }
        catch (error) {
            console.log("REPOSITORY: ERROR EM setCallTimeUser")
            console.error(error)
        }
    }
}

export const callRecorderRepository = new CallRecorderRepository()
