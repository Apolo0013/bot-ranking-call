import 'dotenv/config'

type ENV = {
    TOKEN: string,
    CONNECTION_DB: string,
    CLIENT_ID: string,
    GUILD_ID: string
}

export const env: ENV = {
    TOKEN: process.env.TOKEN!,
    CONNECTION_DB: process.env.CONNECTION_DB!,
    CLIENT_ID: process.env.CLIENT_ID!,
    GUILD_ID: process.env.GUILD_ID!
}
