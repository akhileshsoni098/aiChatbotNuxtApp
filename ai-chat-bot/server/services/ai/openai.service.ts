import OpenAI from "openai"

const client = new OpenAI({
  baseURL: "https://api.tokenfactory.nebius.com/v1/",
  apiKey: process.env.NEBIUS_API_KEY,
});


 const systemPrompt = `You are a helpful ai bot.
 Do not include <think>, internal reasoning, or analysis.
Return plain readable text only.
 `

//dummy
 export const generateAIResponse = async (prompt: string, history: any[]) => {
  // Logic for AI generation (Streaming or Non-streaming)
  return await client.chat.completions.create({
    model: "gpt-4",
    messages: [...history, { role: "user", content: prompt }],
  });
};