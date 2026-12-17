import { client } from "../client"

client.once("clientReady", async (e) => {
    console.log("BOT PRONTO! " + e.user.id)
}) 
