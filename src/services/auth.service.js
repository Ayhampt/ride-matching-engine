import {
  createUser,
  getUserByEmail,
  getUserByRefreshToken,
  getUserByRefreshTokenAndSetToNull,
  storeRefreshToken,
} from "../repositories/user.repository.js";
import {
  InternalServerError,
  UnauthorizedError,
} from "../utils/error/app.error.js";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../utils/helper/jwt.js";
import jwt from "jsonwebtoken";
import { jwtConfig } from "../config/index.js";

export async function registerUser(userData) {
  try {
    const user = await createUser(userData);
    return user;
  } catch (error) {
    throw new InternalServerError("Error registering user", error);
  }
}

export async function loginUser(email, password) {
  const user = await getUserByEmail(email);
  if (!user) {
    throw new UnauthorizedError("Invalid email or password");
  }
  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    throw new UnauthorizedError("Invalid email or password");
  }

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);
  await storeRefreshToken(user._id, refreshToken);

  return { user, accessToken, refreshToken };
}

export async function refreshAccessToken(refreshToken) {
  let payload;
  try {
    payload = jwt.verify(refreshToken, jwtConfig.REFRESH_TOKEN_SECRET, {
      issuer: jwtConfig.ISSUER,
      audience: jwtConfig.AUDIENCE,
    });
  } catch {
    throw new UnauthorizedError("Invalid or expired refresh token");
  }
  const user = await getUserByRefreshToken(refreshToken);
  if (!user) {
    throw new UnauthorizedError("Refresh token not found");
  }
  const accessToken = generateAccessToken(user);
  return { accessToken };
}

export async function logoutUser(refreshToken) {
  try {
    await getUserByRefreshTokenAndSetToNull(refreshToken);
  } catch (error) {
    throw new InternalServerError("error in logging out now at service layer");
  }
}
