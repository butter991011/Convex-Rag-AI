import { internalAction } from "./_generated/server";
import { v } from "convex/values";
import OpenAI from "openai";

/**
 * Generate embeddings using OpenAI
 */
export const generateEmbedding = internalAction({
  args: {
    text: v.string(),
  },
  handler: async (ctx, args): Promise<number[]> => {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error("OPENAI_API_KEY environment variable not set");
    }

    const openai = new OpenAI({ apiKey });

    const response = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: args.text,
    });

    return response.data[0].embedding;
  },
});

/**
 * Helper to create searchable text from property data
 */
export const createPropertySearchText = (property: {
  title: string;
  description: string;
  price: number;
  bedrooms: number;
  bathrooms?: number;
  type: string;
  features: string[];
}) => {
  return `
    Property: ${property.title}
    Description: ${property.description}
    Type: ${property.type}
    Price: R$${property.price.toLocaleString()}
    Bedrooms: ${property.bedrooms}
    ${property.bathrooms ? `Bathrooms: ${property.bathrooms}` : ""}
    Features: ${property.features.join(", ")}
  `.trim();
};

