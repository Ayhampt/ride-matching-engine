import jwt from "jsonwebtoken";
import { jwtConfig } from "../../config/index.js";

export function generateAccessToken(user) {
 return jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    jwtConfig.ACCESS_TOKEN_SECRET,
    {
      expiresIn: jwtConfig.ACCESS_EXPIRES_IN,
      issuer: jwtConfig.ISSUER,
      audience: jwtConfig.AUDIENCE,
    },
  );
}

export function generateRefreshToken(user) {
  return jwt.sign(
    {
      id: user._id,
    },
    jwtConfig.REFRESH_TOKEN_SECRET,
    {
      expiresIn: jwtConfig.REFRESH_EXPIRES_IN,
      issuer: jwtConfig.ISSUER,
      audience: jwtConfig.AUDIENCE,
    },
  );
}
