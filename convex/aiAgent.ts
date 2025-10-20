import { internalAction } from "./_generated/server";
import { v } from "convex/values";
import OpenAI from "openai";

/**
 * AI Agent to process query and generate concise response
 */
export const processWithAI = internalAction({
  args: {
    query: v.string(),
    properties: v.array(
      v.object({
        _id: v.id("properties"),
        _creationTime: v.number(),
        title: v.string(),
        description: v.string(),
        price: v.number(),
        bedrooms: v.number(),
        bathrooms: v.optional(v.number()),
        area: v.optional(v.number()),
        type: v.string(),
        features: v.array(v.string()),
      })
    ),
  },
  handler: async (ctx, args): Promise<string> => {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error("OPENAI_API_KEY environment variable not set");
    }

    const openai = new OpenAI({ apiKey });

    // Format properties for AI
    const propertiesText = args.properties
      .map(
        (p, idx) =>
          `${idx + 1}. ${p.title} - R$${p.price.toLocaleString()} - ${p.bedrooms} bedroom(s)${
            p.bathrooms ? `, ${p.bathrooms} bathroom(s)` : ""
          }${p.area ? `, ${p.area}m²` : ""} - ${p.description}`
      )
      .join("\n");

    const systemPrompt = `You are a real estate assistant. 
Your job is to provide SHORT, OBJECTIVE answers about properties.
Answer in a single sentence, focusing on the most relevant property.
Format prices in Brazilian Reais (R$).
Be concise and factual.`;

    const userPrompt = `User question: "${args.query}"

Available properties:
${propertiesText}

Provide a short, objective response (one sentence maximum).`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.3,
      max_tokens: 100,
    });

    return completion.choices[0].message.content || "No response generated";
  },
});

