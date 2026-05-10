import { Worker } from "bullmq";
import { redisConnection } from "../../../utils/redis";
import { generateAIStream } from "../../ai/openai.service";

export const aiWorker = new Worker(
  "ai-queue",
  async (job) => {
    const { prompt, conversationId, userId } = job.data;
    let fullResponse = "";

    try {
      const stream = await generateAIStream(prompt, []);

      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || "";
        if (content) {
          fullResponse += content;

          // @ts-ignore - Emitting to the specific conversation room
          global.io.to(conversationId).emit("chat:stream_chunk", {
            conversationId,
            content: content,
          });
        }
      }

      // Final event jab stream poori ho jaye (Taaki DB mein save ho sake)
      // @ts-ignore
      global.io.to(conversationId).emit("chat:stream_end", {
        conversationId,
        fullContent: fullResponse,
      });

      // Yahan aap MongoDB mein message save karne ka logic likh sakte hain
      return { success: true, response: fullResponse };

    } catch (error) {
      console.error("AI Worker Error:", error);
      // @ts-ignore
      global.io.to(conversationId).emit("chat:error", { message: "AI failed to respond" });
      throw error;
    }
  },
  { connection: redisConnection }
);