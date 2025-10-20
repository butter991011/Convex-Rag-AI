import { action } from "./_generated/server";
import { api } from "./_generated/api";
import { Id } from "./_generated/dataModel";

/**
 * Seed database with sample data
 */
export const seedProperties = action({
  args: {},
  handler: async (ctx): Promise<{
    message: string;
    results: Array<{ title: string; success?: boolean; propertyId?: Id<"properties">; error?: string }>;
    total: number;
    successful: number;
  }> => {
    console.log("🌱 Seeding properties...");

    const properties = [
      // BUDGET-FRIENDLY / AFFORDABLE OPTIONS
      {
        title: "Compact Studio - Most Affordable",
        description: "The most affordable residential unit available. Small but functional studio apartment perfect for singles or students. Close to public transport and local amenities. Great starter property.",
        price: 185000,
        bedrooms: 1,
        bathrooms: 1,
        area: 28,
        type: "residential",
        features: ["affordable", "near metro", "student friendly"],
      },
      {
        title: "Economic 1-Bedroom Unit",
        description: "Very affordable residential apartment ideal for first-time buyers. Simple layout with essential amenities. Located in developing neighborhood with good transport links.",
        price: 220000,
        bedrooms: 1,
        bathrooms: 1,
        area: 35,
        type: "residential",
        features: ["cheap", "affordable", "near bus", "basic amenities"],
      },
      {
        title: "Budget Studio Downtown",
        description: "Affordable studio apartment in downtown area. Perfect for young professionals on a budget. Walking distance to offices and shops.",
        price: 245000,
        bedrooms: 1,
        bathrooms: 1,
        area: 32,
        type: "residential",
        features: ["downtown", "affordable", "walkable", "near metro"],
      },
      {
        title: "Starter 1-Bedroom Apartment",
        description: "Economical residential property for first-time buyers. Clean and well-maintained with basic features. Good investment opportunity.",
        price: 265000,
        bedrooms: 1,
        bathrooms: 1,
        area: 38,
        type: "residential",
        features: ["affordable", "investment", "clean", "maintained"],
      },
      {
        title: "Cozy Studio Apartment",
        description: "Perfect starter home in downtown area with modern amenities. Affordable residential unit with good layout and natural light.",
        price: 298000,
        bedrooms: 1,
        bathrooms: 1,
        area: 45,
        type: "residential",
        features: ["parking", "balcony", "near metro", "affordable"],
      },
      
      // MID-RANGE OPTIONS
      {
        title: "Budget-Friendly 1-Bedroom",
        description: "Affordable residential option near public transportation. Great for singles or couples starting out. Well-connected neighborhood.",
        price: 320000,
        bedrooms: 1,
        bathrooms: 1,
        area: 40,
        type: "residential",
        features: ["near metro", "affordable", "good transport"],
      },
      {
        title: "Value 2-Bedroom Apartment",
        description: "Affordable 2-bedroom residential unit perfect for small families. Good space for the price with parking included.",
        price: 380000,
        bedrooms: 2,
        bathrooms: 1,
        area: 55,
        type: "residential",
        features: ["parking", "family friendly", "affordable", "good value"],
      },
      {
        title: "City Center 1-Bedroom",
        description: "Well-priced residential apartment in the heart of the city. Modern finishes and convenient location. Perfect for professionals.",
        price: 425000,
        bedrooms: 1,
        bathrooms: 1,
        area: 48,
        type: "residential",
        features: ["city center", "modern", "walkable", "near offices"],
      },
      {
        title: "Modern 2-Bedroom Apartment",
        description: "Contemporary residential design with smart home features. Great for tech-savvy buyers looking for modern amenities.",
        price: 480000,
        bedrooms: 2,
        bathrooms: 2,
        area: 75,
        type: "residential",
        features: ["parking", "smart home", "gym", "playground"],
      },
      {
        title: "Spacious 2-Bedroom Unit",
        description: "Large residential apartment with excellent layout. Two full bathrooms and plenty of storage. Family-friendly building.",
        price: 520000,
        bedrooms: 2,
        bathrooms: 2,
        area: 82,
        type: "residential",
        features: ["spacious", "storage", "family friendly", "playground"],
      },
      
      // UPPER MID-RANGE
      {
        title: "Premium 2-Bedroom with View",
        description: "Quality residential apartment with city views. Modern kitchen and high-end finishes. Great location with amenities.",
        price: 590000,
        bedrooms: 2,
        bathrooms: 2,
        area: 88,
        type: "residential",
        features: ["city view", "modern kitchen", "parking", "gym"],
      },
      {
        title: "Family Home in Suburbs",
        description: "Comfortable 3-bedroom residential house with backyard and garage. Perfect for growing families. Quiet neighborhood with good schools.",
        price: 650000,
        bedrooms: 3,
        bathrooms: 2,
        area: 150,
        type: "residential",
        features: ["garage", "backyard", "garden", "quiet area", "schools"],
      },
      {
        title: "Beachfront Apartment",
        description: "Beautiful 2-bedroom residential apartment steps from the beach. Ocean breeze and stunning sunset views daily.",
        price: 720000,
        bedrooms: 2,
        bathrooms: 2,
        area: 85,
        type: "residential",
        features: ["beach access", "parking", "pool", "balcony", "ocean view"],
      },
      {
        title: "Garden Villa 3-Bedroom",
        description: "Charming residential villa with private garden. Three spacious bedrooms and modern amenities. Great for families.",
        price: 780000,
        bedrooms: 3,
        bathrooms: 2,
        area: 160,
        type: "residential",
        features: ["garden", "parking", "modern", "family friendly"],
      },
      
      // LUXURY OPTIONS
      {
        title: "Luxury 3-Bedroom Apartment",
        description: "Spacious residential apartment with ocean view and premium finishes. High-end appliances and luxury amenities throughout.",
        price: 850000,
        bedrooms: 3,
        bathrooms: 2,
        area: 120,
        type: "residential",
        features: ["parking", "pool", "gym", "ocean view", "security", "luxury"],
      },
      {
        title: "Executive 3-Bedroom Condo",
        description: "Premium residential condominium with top-floor location. Panoramic city views and concierge service.",
        price: 980000,
        bedrooms: 3,
        bathrooms: 3,
        area: 135,
        type: "residential",
        features: ["panoramic view", "concierge", "parking", "pool", "gym"],
      },
      {
        title: "Luxury 4-Bedroom House",
        description: "Stunning residential property with four bedrooms and modern design. Large plot with garden and pool.",
        price: 1250000,
        bedrooms: 4,
        bathrooms: 3,
        area: 220,
        type: "residential",
        features: ["pool", "garden", "garage", "luxury", "modern design"],
      },
      {
        title: "Penthouse with Rooftop",
        description: "Exclusive residential penthouse with private rooftop terrace. Ultimate luxury living with premium amenities and service.",
        price: 1500000,
        bedrooms: 4,
        bathrooms: 3,
        area: 200,
        type: "residential",
        features: ["rooftop", "luxury", "pool", "gym", "concierge", "parking"],
      },
      {
        title: "Waterfront Mansion",
        description: "Ultra-luxury residential estate on the waterfront. Five bedrooms with breathtaking views. Private dock and infinity pool.",
        price: 2800000,
        bedrooms: 5,
        bathrooms: 4,
        area: 350,
        type: "residential",
        features: ["waterfront", "luxury", "private dock", "infinity pool", "estate"],
      },
      
      // COMMERCIAL PROPERTIES
      {
        title: "Small Retail Space",
        description: "Affordable commercial space perfect for startups or small businesses. Ground floor with good foot traffic.",
        price: 380000,
        bedrooms: 0,
        bathrooms: 1,
        area: 45,
        type: "commercial",
        features: ["ground floor", "foot traffic", "affordable", "retail"],
      },
      {
        title: "Commercial Office Suite",
        description: "Modern commercial office space in business district. Ready to move in with fitted interiors.",
        price: 680000,
        bedrooms: 0,
        bathrooms: 2,
        area: 85,
        type: "commercial",
        features: ["business district", "fitted", "elevator", "parking"],
      },
      {
        title: "Commercial Office Space",
        description: "Prime location commercial office space for growing businesses. Excellent connectivity and amenities.",
        price: 950000,
        bedrooms: 0,
        bathrooms: 2,
        area: 100,
        type: "commercial",
        features: ["central location", "parking", "elevator", "reception"],
      },
      {
        title: "Large Commercial Building",
        description: "Spacious commercial property suitable for corporate offices. Multiple floors with modern facilities.",
        price: 1800000,
        bedrooms: 0,
        bathrooms: 6,
        area: 450,
        type: "commercial",
        features: ["corporate", "multiple floors", "parking", "security", "central"],
      },
      
      // ADDITIONAL VARIETY
      {
        title: "Student Accommodation Studio",
        description: "Perfect residential unit for students. Very affordable with all utilities included. Close to university campus.",
        price: 195000,
        bedrooms: 1,
        bathrooms: 1,
        area: 25,
        type: "residential",
        features: ["student friendly", "affordable", "near university", "utilities included"],
      },
      {
        title: "Renovated 2-Bedroom Classic",
        description: "Newly renovated residential apartment in classic building. Modern updates while maintaining character.",
        price: 440000,
        bedrooms: 2,
        bathrooms: 1,
        area: 68,
        type: "residential",
        features: ["renovated", "classic building", "modern", "character"],
      },
      {
        title: "Pet-Friendly 2-Bedroom",
        description: "Residential apartment welcoming pets. Ground floor with direct garden access. Perfect for pet owners.",
        price: 465000,
        bedrooms: 2,
        bathrooms: 2,
        area: 72,
        type: "residential",
        features: ["pet friendly", "garden access", "ground floor", "parking"],
      },
      {
        title: "Loft-Style 2-Bedroom",
        description: "Industrial-style residential loft with high ceilings. Open concept living with modern amenities.",
        price: 580000,
        bedrooms: 2,
        bathrooms: 2,
        area: 95,
        type: "residential",
        features: ["high ceilings", "loft style", "open concept", "industrial"],
      },
      {
        title: "Golf Course Villa",
        description: "Exclusive residential villa overlooking golf course. Luxury living with spectacular green views.",
        price: 1650000,
        bedrooms: 4,
        bathrooms: 3,
        area: 280,
        type: "residential",
        features: ["golf course", "luxury", "garden", "views", "exclusive"],
      },
    ];

    const results: Array<{ title: string; success?: boolean; propertyId?: Id<"properties">; error?: string }> = [];

    for (const property of properties) {
      try {
        const result: { success: boolean; propertyId: Id<"properties"> } = await ctx.runAction(api.properties.createProperty, property);
        results.push({ title: property.title, ...result });
        console.log(`✅ Created: ${property.title}`);
      } catch (error) {
        console.error(`❌ Failed to create ${property.title}:`, error);
        results.push({
          title: property.title,
          success: false,
          error: error instanceof Error ? error.message : "Unknown error",
        });
      }
    }

    console.log("✨ Seeding complete!");
    return {
      message: "Properties seeded successfully",
      results,
      total: properties.length,
      successful: results.filter((r) => r.success).length,
    };
  },
});

/**
 * Seed authorized users
 */
export const seedUsers = action({
  args: {},
  handler: async (ctx): Promise<{
    message: string;
    results: Array<{ phoneNumber: string; success?: boolean; userId?: Id<"users">; message?: string; error?: string }>;
    total: number;
    successful: number;
  }> => {
    console.log("🌱 Seeding users...");

    const users = [
      { phoneNumber: "+5511999999999", name: "Broker John" },
      { phoneNumber: "+5511888888888", name: "Broker Maria" },
      { phoneNumber: "+5511777777777", name: "Broker Carlos" },
    ];

    const results: Array<{ phoneNumber: string; success?: boolean; userId?: Id<"users">; message?: string; error?: string }> = [];

    for (const user of users) {
      try {
        const result: { success: boolean; userId?: Id<"users">; message: string } = await ctx.runMutation(api.auth.registerUser, user);
        results.push({ phoneNumber: user.phoneNumber, ...result });
        console.log(`✅ Registered: ${user.name} (${user.phoneNumber})`);
      } catch (error) {
        console.error(`❌ Failed to register ${user.phoneNumber}:`, error);
        results.push({
          phoneNumber: user.phoneNumber,
          success: false,
          error: error instanceof Error ? error.message : "Unknown error",
        });
      }
    }

    console.log("✨ User seeding complete!");
    return {
      message: "Users seeded successfully",
      results,
      total: users.length,
      successful: results.filter((r) => r.success).length,
    };
  },
});

/**
 * Seed everything at once
 */
export const seedAll = action({
  args: {},
  handler: async (ctx): Promise<{
    success: boolean;
    users: {
      message: string;
      results: Array<{ phoneNumber: string; success?: boolean; userId?: Id<"users">; message?: string; error?: string }>;
      total: number;
      successful: number;
    };
    properties: {
      message: string;
      results: Array<{ title: string; success?: boolean; propertyId?: Id<"properties">; error?: string }>;
      total: number;
      successful: number;
    };
  }> => {
    console.log("🚀 Starting complete database seed...");

    // Seed users first
    const usersResult: {
      message: string;
      results: Array<{ phoneNumber: string; success?: boolean; userId?: Id<"users">; message?: string; error?: string }>;
      total: number;
      successful: number;
    } = await ctx.runAction(api.seed.seedUsers);
    console.log("Users:", usersResult.message);

    // Then seed properties
    const propertiesResult: {
      message: string;
      results: Array<{ title: string; success?: boolean; propertyId?: Id<"properties">; error?: string }>;
      total: number;
      successful: number;
    } = await ctx.runAction(api.seed.seedProperties);
    console.log("Properties:", propertiesResult.message);

    return {
      success: true,
      users: usersResult,
      properties: propertiesResult,
    };
  },
});

