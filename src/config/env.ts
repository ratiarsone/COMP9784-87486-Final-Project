import dotenv from "dotenv";

dotenv.config({ quiet: true });

export const env = {
  port: parseInt(process.env.PORT ?? "3000", 10),
  mongoUri: process.env.MONGODB_URI ?? "mongodb://localhost:27017/license-plates",
  apiKey: process.env.API_KEY ?? "your-secret-api-key",
  rateLimitWindowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS ?? "900000", 10),
  rateLimitMax: parseInt(process.env.RATE_LIMIT_MAX ?? "100", 10),
};
