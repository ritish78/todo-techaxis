import { Request, Response, NextFunction } from "express";
import { AuthError } from "src/utils/error";
import jwt from "jsonwebtoken";
import { JWT_ACCESS } from "src/config";
import { JWTData } from "src/types/jwt";

export const authUser = (req: Request, res: Response, next: NextFunction) => {
  const accessToken = req.cookies?.accessToken;

  if (!accessToken) {
    throw new AuthError("You are not authenticated! Login to continue!", 401);
  }

  try {
    const decoded = jwt.verify(accessToken, JWT_ACCESS) as JWTData;
    req.user = decoded;

    next();
  } catch (error) {
    throw new AuthError("Invalid Token! Login again to continue!", 401);
  }
};
