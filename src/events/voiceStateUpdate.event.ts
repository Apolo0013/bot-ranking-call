import { callRecorder, client } from "../client"

client.on("voiceStateUpdate", (b, f) => {  
    callRecorder.EventVoiceState(b, f) // Call Recorder
})