import 'dotenv/config'

type ENV = {
    TOKEN: string,
    CONNECTION_DB: string
}

export const env: ENV = {
    TOKEN: process.env.TOKEN!,
    CONNECTION_DB: process.env.CONNECTION_DB!
}
