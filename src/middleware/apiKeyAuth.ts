import type { NextFunction, Request, Response } from "express";
import { env } from "../config/env.js";

export function apiKeyAuth(req: Request, res: Response, next: NextFunction): void {
  const providedKey = req.header("x-api-key");

  if (!providedKey || providedKey !== env.apiKey) {
    res.status(401).json({ message: "Invalid or missing API key." });
    return;
  }

  next();
}
