import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
import db from "../models/index.js";

const secret = process.env.JWT_SECRET;

export default async function (req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "No token provided" });
  const parts = authHeader.split(" ");
  if (parts.length !== 2) return res.status(401).json({ message: "Token error" });
  const [scheme, token] = parts;
  if (!/^Bearer$/i.test(scheme)) return res.status(401).json({ message: "Malformed token" });

  try {
    const payload = jwt.verify(token, secret);
    // attach user to request
    const user = await db.User.findByPk(payload.id);
    if (!user) return res.status(401).json({ message: "User not found" });
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token", error: err.message });
  }
}
