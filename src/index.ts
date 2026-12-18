
import { client } from "./client";
//eventos
import './events'
//ENV
import { env } from "./config";
//Conector do banco de dados
import "./repository/conection"


client.login(env.TOKEN)