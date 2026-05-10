import { Worker } from "bullmq";

import { redisConnection } from "../../../utils/redis";

import { generateAIResponse } from "../../ai/openai.service";

export const aiWorker = new Worker(
  "ai-queue",
  async (job) => {
    const { prompt, conversationId, userId } = job.data;

    const response = await generateAIResponse(prompt, []);

    // 2. Emit via Socket (We will set this up next)
    // eventBus.emit('ai:done', { conversationId, content: response });

    return response;
  },
  { connection: redisConnection },
);
