
import { client } from "./client";
//eventos
import './events'
import { env } from "./config";
import "./repository/conection"


client.login(env.TOKEN)