import { NextFunction, Request, Response } from "express";

export type MiddlewareFnType = (
  req: Request,
  res: Response,
  next: NextFunction
) => void;
