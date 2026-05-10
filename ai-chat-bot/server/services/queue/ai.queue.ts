import { Queue } from "bullmq";
import { redisConnection } from "../../utils/redis";

/**
 * AI Queue Configuration
 * Iska kaam hai AI requests ko temporarily Redis mein hold karna
 * jab tak Worker use utha nahi leta.
 */
export const aiQueue = new Queue("ai-queue", {
  connection: redisConnection,
  defaultJobOptions: {
    // Agar AI fail ho jaye (Nebius error), toh 3 baar try karega
    attempts: 3,
    backoff: {
      type: "exponential",
      delay: 2000, // Har fail ke baad wait time badhega (2s, 4s, 8s...)
    },
    removeOnComplete: true, // Success hone par memory se hata do
    removeOnFail: false,   // Failure par rakho taaki hum debug kar sakein
  },
});

console.log("🚀 AI BullMQ Queue Initialized"); 