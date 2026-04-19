import jwt from "jsonwebtoken";
import { Response } from "express";
import { JWT_ACCESS, JWT_REFRESH, NODE_ENV } from "src/config";

/**
 * @param userId        string
 * @param fullName      string
 * @returns
 */
const generateAccessToken = (userId: string, fullName: string) => {
  const payload = {
    user: {
      id: userId,
      fullName,
    },
  };
  return jwt.sign(payload, JWT_ACCESS, { expiresIn: "15m" });
};

/**
 * @param userId        string
 * @param fullName      string
 * @returns
 */
const generateRefreshToken = (userId: string, fullName: string) => {
  const payload = {
    user: {
      id: userId,
      fullName,
    },
  };

  return jwt.sign(payload, JWT_REFRESH, { expiresIn: "7d" });
};

/**
 * @param userId        string
 * @param fullName      string
 * @returns
 */
export const generateJWT = (res: Response, userId: string, fullName: string) => {
  const accessToken = generateAccessToken(userId, fullName);
  const refreshToken = generateRefreshToken(userId, fullName);

  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 15 * 60 * 1000,
  });

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return { accessToken, refreshToken };
};
