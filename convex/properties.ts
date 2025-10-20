import { mutation, query, action, internalMutation } from "./_generated/server";
import { v } from "convex/values";
import { internal } from "./_generated/api";
import { Id } from "./_generated/dataModel";

/**
 * Create a new property with embedding
 */
export const createProperty = action({
  args: {
    title: v.string(),
    description: v.string(),
    price: v.number(),
    bedrooms: v.number(),
    bathrooms: v.optional(v.number()),
    area: v.optional(v.number()),
    type: v.string(),
    features: v.array(v.string()),
  },
  handler: async (ctx, args): Promise<{ success: boolean; propertyId: Id<"properties"> }> => {
    // Generate searchable text
    const searchText = `
      Property: ${args.title}
      Description: ${args.description}
      Type: ${args.type}
      Price: R$${args.price.toLocaleString()}
      Bedrooms: ${args.bedrooms}
      ${args.bathrooms ? `Bathrooms: ${args.bathrooms}` : ""}
      ${args.area ? `Area: ${args.area}m²` : ""}
      Features: ${args.features.join(", ")}
    `.trim();

    // Generate embedding
    const embedding: number[] = await ctx.runAction(internal.embeddings.generateEmbedding, {
      text: searchText,
    });

    // Store property with embedding
    const propertyId: Id<"properties"> = await ctx.runMutation(internal.properties.insertProperty, {
      ...args,
      embedding,
    });

    return { success: true, propertyId };
  },
});

/**
 * Internal mutation to insert property
 */
export const insertProperty = internalMutation({
  args: {
    title: v.string(),
    description: v.string(),
    price: v.number(),
    bedrooms: v.number(),
    bathrooms: v.optional(v.number()),
    area: v.optional(v.number()),
    type: v.string(),
    features: v.array(v.string()),
    embedding: v.array(v.number()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("properties", {
      ...args,
      createdAt: Date.now(),
    });
  },
});

/**
 * Get all properties
 */
export const listProperties = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("properties").collect();
  },
});

/**
 * Vector search for properties
 */
export const vectorSearch = action({
  args: {
    query: v.string(),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args): Promise<any> => {
    // Generate embedding for the query
    const queryEmbedding: number[] = await ctx.runAction(internal.embeddings.generateEmbedding, {
      text: args.query,
    });

    // Perform vector search
    const results: any = await ctx.vectorSearch("properties", "by_embedding", {
      vector: queryEmbedding,
      limit: args.limit || 5,
    });

    return results;
  },
});

