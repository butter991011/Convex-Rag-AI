import { mutation, query, QueryCtx } from "./_generated/server";
import { v } from "convex/values";
import { Doc } from "./_generated/dataModel";

/**
 * Register a new user with phone number
 */
export const registerUser = mutation({
  args: {
    phoneNumber: v.string(),
    name: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    // Check if user already exists
    const existing = await ctx.db
      .query("users")
      .withIndex("by_phone", (q) => q.eq("phoneNumber", args.phoneNumber))
      .first();

    if (existing) {
      return { success: false, message: "User already registered" };
    }

    const userId = await ctx.db.insert("users", {
      phoneNumber: args.phoneNumber,
      name: args.name,
      createdAt: Date.now(),
    });

    return { success: true, userId, message: "User registered successfully" };
  },
});

/**
 * Check if a phone number is authorized
 */
export const isAuthorized = query({
  args: {
    phoneNumber: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await ctx.db
      .query("users")
      .withIndex("by_phone", (q) => q.eq("phoneNumber", args.phoneNumber))
      .first();

    return {
      authorized: !!user,
      user: user ? { id: user._id, name: user.name } : null,
    };
  },
});

/**
 * Internal helper to verify authorization
 */
export const verifyAuth = async (ctx: QueryCtx, phoneNumber: string): Promise<Doc<"users">> => {
  const user = await ctx.db
    .query("users")
    .withIndex("by_phone", (q) => q.eq("phoneNumber", phoneNumber))
    .first();

  if (!user) {
    throw new Error("Unauthorized: Phone number not registered");
  }

  return user;
};

