import { EventEmitter2 } from "eventemitter2";
import { aiQueue } from "../services/queue/ai.queue"; 

export const eventBus = new EventEmitter2();

eventBus.on("message:received", async (payload) => {
  console.log(` Adding job to AI Queue for Room: ${payload.conversationId}`);
  
  await aiQueue.add("process-ai", {
    prompt: payload.content,
    conversationId: payload.conversationId,
    userId: payload.userId, // JWT se jo aaya tha
  });
});