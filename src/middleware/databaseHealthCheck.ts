import type { NextFunction, Request, Response } from "express";
import { isDatabaseConnected } from "../db/mongo.js";

export function databaseHealthCheck(_req: Request, res: Response, next: NextFunction): void {
  if (!isDatabaseConnected()) {
    res.status(503).json({ message: "Service is unavailble, please try again." });
    return;
  }

  next();
}
