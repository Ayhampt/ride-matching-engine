import { jwtConfig } from "../config/index.js";
import jwt from "jsonwebtoken";
import { getUserById } from "../repositories/user.repository.js";
import {
  ForbiddenError,
  UnauthorizedError,
} from "../utils/error/app.error.js";

export const requireAuth = async (req, res, next) => {
  const token =
    req.header("Authorization")?.replace("Bearer ", "") ||
    req.cookies?.accessToken;

  if (!token) return res.status(401).send("Access Denied");

  try {
    const verified = jwt.verify(token, jwtConfig.ACCESS_TOKEN_SECRET);
    const user = await getUserById(verified.id);
    if (!user) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    req.user = user;

    next();
  } catch (error) {
    console.error(error);
    res.status(400).send("Invalid Token");
  }
};

export const requireRole = (...allowedRoles) => (req, res, next) => {
  if (!req.user) {
    return next(new UnauthorizedError("Authentication required"));
  }

  if (!allowedRoles.includes(req.user.role)) {
    return next(new ForbiddenError("Insufficient permissions"));
  }

  return next();
};
