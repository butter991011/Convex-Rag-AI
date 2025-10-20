# RAG-Based Broker Assistant System

A simple RAG (Retrieval Augmented Generation) system built with Convex for answering broker queries about real estate units.

## System Overview

**Flow:**
1. Broker sends a message (e.g., "What is the cheapest residential unit available?")
2. System checks authorization using phone number
3. Query is embedded and searched in vector database
4. Top matches with confidence > 0.9 are selected
5. Returns short, objective response (e.g., "The most affordable unit is R$298,000 - 2 bedrooms")

## Tech Stack

- **Backend:** Convex
- **Vector Database:** Convex Vector Search
- **Embeddings:** OpenAI API (text-embedding-3-small)
- **AI Agent:** OpenAI GPT-4

## Project Structure

```
├── convex/
│   ├── schema.ts          # Database schema
│   ├── auth.ts            # Phone number authentication
│   ├── properties.ts      # Property data management
│   ├── vectorSearch.ts    # Vector search utilities
│   ├── aiAgent.ts         # AI agent for query processing
│   ├── query.ts           # Main query endpoint
│   └── seed.ts            # Seed data script
├── package.json
├── tsconfig.json
└── README.md
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Initialize Convex

```bash
npx convex dev
```

### 3. Set Environment Variables

In your Convex dashboard, add these environment variables:
- `OPENAI_API_KEY`: Your OpenAI API key

### 4. Seed Database

Run the seed function to populate with sample properties:

```bash
npx convex run seed:seedProperties
```

### 5. Test the System

Use the Convex dashboard or make API calls to test the query endpoint.

## API Usage

### Query Endpoint

```typescript
// convex.query.processQuery
{
  phoneNumber: "+5511999999999",
  message: "What is the cheapest residential unit available?"
}
```

**Response:**
```json
{
  "success": true,
  "response": "The most affordable unit is R$298,000 - 2 bedrooms",
  "confidence": 0.95
}
```

## Key Features

- **Phone Number Authentication**: Validates users before processing queries
- **Vector Search**: Uses embeddings for semantic search
- **Confidence Threshold**: Only returns results with >0.9 confidence
- **Concise Responses**: AI agent formats responses objectively

## Development Notes

- This is a focused implementation for the core objectives
- Not designed for large-scale production (keep it simple)
- Vector embeddings are generated on property creation
- All queries require valid phone number authorization

## Environment Variables Required

- `OPENAI_API_KEY` - For embeddings and AI responses

## Example Queries

1. "What is the cheapest residential unit available?"
2. "Show me a 3 bedroom apartment"
3. "What properties are under R$500,000?"
4. "Find me a unit with parking"

## Next Steps

1. Add more properties via the `createProperty` mutation
2. Register authorized phone numbers via `registerUser` mutation
3. Query the system via `processQuery` action

