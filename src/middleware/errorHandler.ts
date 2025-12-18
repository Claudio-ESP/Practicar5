import { Request, Response, NextFunction } from "express";

// JSON inválido
export function jsonErrorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (err && err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON body" });
  }
  return next(err);
}

// 404 rutas no existentes
export function notFoundHandler(req: Request, res: Response) {
  return res.status(404).json({ message: "Not found" });
}

// error genérico
export function genericErrorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) {
  console.error(err);
  if (res.headersSent) {
    return next(err);
  }
  return res.status(500).json({ message: "Internal server error" });
}
