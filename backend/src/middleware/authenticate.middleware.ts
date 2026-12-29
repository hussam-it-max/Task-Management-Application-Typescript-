import {Request,Response,NextFunction} from "express";
import jwt from "jsonwebtoken";
import { StatusCodes } from "http-status-codes";
import { AUTH_COOKIE_NAME } from "../config/cookie.js";
import {env} from "../config/env.js";


function getUserIdFromToken(req: Request): string | null {
  const token: unknown = req.cookies?.[AUTH_COOKIE_NAME];
  if (typeof token !== "string" || token === "") return null;

  try {
    const payload = jwt.verify(token, env.JWT_SECRET, { algorithms: ["HS256"] });
    if (typeof payload === "string" || typeof payload.sub !== "string") return null;
    return payload.sub;
  } catch {
    return null;
  }
}

// Protected routes: no valid token → 401
export const authenticate = (req: Request, res: Response, next: NextFunction): void => {
  const userId = getUserIdFromToken(req);
  if (!userId) {
    res.status(StatusCodes.UNAUTHORIZED).json({ message: "Please log in" });
    return;
  }
  req.userId = userId;
  next();
};

// Public routes that want to know the user if there is one
export const optionalAuthenticate = (req: Request, _res: Response, next: NextFunction): void => {
  const userId = getUserIdFromToken(req);
  if (userId) {
    req.userId = userId;
  }
  next();
};