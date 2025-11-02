import { verifyToken } from "../utils/jwt.js";

export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Token required" });

  const payload = verifyToken(token);
  if (!payload) return res.status(403).json({ message: "Invalid or expired token" });

  req.user = payload;
  next();
};
