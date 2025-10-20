import { action, internalQuery } from "./_generated/server";
import { v } from "convex/values";
import { internal, api } from "./_generated/api";
import { Doc } from "./_generated/dataModel";

/**
 * Main query endpoint - handles broker queries with RAG
 */
export const processQuery = action({
  args: {
    phoneNumber: v.string(),
    message: v.string(),
  },
  handler: async (ctx, args): Promise<{
    success: boolean;
    response?: string | null;
    error?: string;
    confidence?: number;
    matches?: number;
  }> => {
    try {
      // Step 1: Check authorization
      const authResult = await ctx.runQuery(api.auth.isAuthorized, {
        phoneNumber: args.phoneNumber,
      });

      if (!authResult.authorized) {
        return {
          success: false,
          error: "Unauthorized: Phone number not registered",
          response: null,
        };
      }

      // Step 2: Generate embedding for query
      const queryEmbedding = await ctx.runAction(internal.embeddings.generateEmbedding, {
        text: args.message,
      });

      // Step 3: Vector search for relevant properties
      const searchResults = await ctx.vectorSearch("properties", "by_embedding", {
        vector: queryEmbedding,
        limit: 10, // Get top 10 to filter by confidence
      });

      // Step 4: Filter by confidence threshold (>0.9)
      const highConfidenceResults = searchResults.filter(
        (result) => result._score > 0.9
      );

      if (highConfidenceResults.length === 0) {
        return {
          success: true,
          response: "No properties found matching your criteria with high confidence.",
          confidence: 0,
          matches: 0,
        };
      }

      // Step 5: Get property details
      const propertyIds = highConfidenceResults.map((r) => r._id);
      const properties = [];

      for (const id of propertyIds) {
        const property = await ctx.runQuery(internal.query.getPropertyById, {
          propertyId: id,
        });
        if (property) {
          properties.push(property);
        }
      }

      // Step 6: Use AI agent to generate concise response
      const response: string = await ctx.runAction(internal.aiAgent.processWithAI, {
        query: args.message,
        properties: properties.map((p) => ({
          _id: p._id,
          _creationTime: p._creationTime,
          title: p.title,
          description: p.description,
          price: p.price,
          bedrooms: p.bedrooms,
          bathrooms: p.bathrooms,
          area: p.area,
          type: p.type,
          features: p.features,
        })),
      });

      return {
        success: true,
        response,
        confidence: highConfidenceResults[0]._score,
        matches: highConfidenceResults.length,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
        response: null,
      };
    }
  },
});

/**
 * Internal query to get property by ID
 */
export const getPropertyById = internalQuery({
  args: {
    propertyId: v.id("properties"),
  },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.propertyId);
  },
});

