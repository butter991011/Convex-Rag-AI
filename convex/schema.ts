import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // Authorized users with phone numbers
  users: defineTable({
    phoneNumber: v.string(),
    name: v.optional(v.string()),
    createdAt: v.number(),
  }).index("by_phone", ["phoneNumber"]),

  // Real estate properties with vector embeddings
  properties: defineTable({
    title: v.string(),
    description: v.string(),
    price: v.number(),
    bedrooms: v.number(),
    bathrooms: v.optional(v.number()),
    area: v.optional(v.number()), // in square meters
    type: v.string(), // "residential", "commercial", etc.
    features: v.array(v.string()), // ["parking", "pool", "gym", etc.]
    embedding: v.array(v.number()), // Vector embedding for search
    createdAt: v.number(),
  })
    .vectorIndex("by_embedding", {
      vectorField: "embedding",
      dimensions: 1536, // OpenAI text-embedding-3-small dimension
      filterFields: ["type"],
    })
    .index("by_price", ["price"])
    .index("by_type", ["type"]),
});

