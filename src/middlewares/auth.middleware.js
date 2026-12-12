import jwt from "jsonwebtoken";
import { NotFoundError } from "../utils/error/app.error.js";

export function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const token = header.split(" ")[1];
  try {
    const decoded = jwt.verify(token, jwtConfig.ACCESS_TOKEN_SECRET);

    req.user = {
      id: decoded.id,
      role: decoded.role,
    };
    next();
  } catch (error) {
    return new NotFoundError("Invalid or expired token");

  }
}
