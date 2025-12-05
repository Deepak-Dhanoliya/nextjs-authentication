import jwt, { SignOptions } from "jsonwebtoken";

if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET not set");

export function signToken(payload: object) {
  const options: SignOptions = {
    expiresIn: "7d",
  };
  return jwt.sign(payload, process.env.JWT_SECRET!, options);
}

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, process.env.JWT_SECRET!);
  } catch (err) {
    return null;
  }
}
