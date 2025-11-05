// // api/services/tokenService.ts
// import dotenv from "dotenv";
// dotenv.config();
// import jwt from "jsonwebtoken";
// import bcrypt from "bcrypt";
// import crypto from "crypto";


// const JWT_SECRET = process.env.JWT_SECRET || "secret";
// const ACCESS_EXPIRES = process.env.JWT_EXPIRES_IN || "15m";
// const REFRESH_DAYS = Number(process.env.REFRESH_TOKEN_EXPIRES_DAYS || 30);

// export const signAccessToken = (payload: object) =>
// //   jwt.sign(payload, JWT_SECRET, { expiresIn: ACCESS_EXPIRES });

// export const verifyAccessToken = (token: string) =>
//   jwt.verify(token, JWT_SECRET) as any;

// export const generateRefreshToken = async () => {
//   const token = crypto.randomBytes(48).toString("hex");
//   const hash = await bcrypt.hash(token, 10);
//   const expiresAt = new Date(Date.now() + REFRESH_DAYS * 24 * 3600 * 1000);
//   return { token, hash, expiresAt };
// };

// export const verifyRefreshTokenHash = async (token: string, hash: string) =>
//   bcrypt.compare(token, hash);
//api/services/tokenService.ts

//api/services/tokenService.ts
import { SignJWT, jwtVerify, JWTPayload } from "jose";
import crypto from "crypto";
import bcrypt from "bcrypt";
import dotenv from "dotenv";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || "secret";
const ACCESS_EXPIRES = process.env.JWT_EXPIRES_IN || "15m";
const REFRESH_DAYS = Number(process.env.REFRESH_TOKEN_EXPIRES_DAYS || 30);

const encoder = new TextEncoder();

export const signAccessToken = async (
  payload: Record<string, string | number>
): Promise<string> => {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime(ACCESS_EXPIRES)
    .sign(encoder.encode(JWT_SECRET));
};

export const verifyAccessToken = async (token: string): Promise<JWTPayload> => {
  const { payload } = await jwtVerify(token, encoder.encode(JWT_SECRET));
  return payload;
};

export const generateRefreshToken = async () => {
  const token = crypto.randomBytes(48).toString("hex");
  const hash = await bcrypt.hash(token, 10);
  const expiresAt = new Date(Date.now() + REFRESH_DAYS * 24 * 3600 * 1000);
  return { token, hash, expiresAt };
};

export const verifyRefreshTokenHash = async (token: string, hash: string) => {
  return bcrypt.compare(token, hash);
};
