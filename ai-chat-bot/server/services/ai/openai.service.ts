import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://api.tokenfactory.nebius.com/v1/",
  apiKey: process.env.NEBIUS_API_KEY,
});

const systemPrompt = `You are a helpful ai bot. Do not include <think>, internal reasoning, or analysis. Return plain readable text only.`;

export const generateAIStream = async (prompt: string, history: any[] = []) => {
  return await client.chat.completions.create({
    model: "meta-llama/Meta-Llama-3.1-70B-Instruct", // Nebius par jo model aap use kar rahe hain
    messages: [
      { role: "system", content: systemPrompt },
      ...history,
      { role: "user", content: prompt },
    ],
    stream: true,
  });
};
