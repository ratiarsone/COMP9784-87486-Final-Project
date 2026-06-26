import type { NextFunction, Request, Response } from "express";

export function notFoundHandler(req: Request, res: Response, _next: NextFunction): void {
  res.status(401).json({ message: `${req.originalUrl} does not exists.` });
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  console.error(err);
  res.status(503).json({ message: "Service is unavailble, please try again." });
}
