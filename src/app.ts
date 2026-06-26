import compression from "compression";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import { env } from "./config/env.js";
import { apiKeyAuth } from "./middleware/apiKeyAuth.js";
import { databaseHealthCheck } from "./middleware/databaseHealthCheck.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import licensePlateRoutes from "./routes/licensePlate.routes.js";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(compression());
  app.use(express.json());

  app.use(
    rateLimit({
      windowMs: env.rateLimitWindowMs,
      max: env.rateLimitMax,
      standardHeaders: true,
      legacyHeaders: false,
    }),
  );

  app.use("/license-plates", apiKeyAuth, databaseHealthCheck, licensePlateRoutes);
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
