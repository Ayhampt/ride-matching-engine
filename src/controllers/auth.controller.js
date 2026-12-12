import { registerUser, loginUser } from "../services/auth.service.js";
import {
  accessTokenOptions,
  refreshTokenOptions,
} from "../config/cookie.config.js";
import logger from "../config/logger.config.js";

export async function registerUserHandler(req, res) {
  const user = await registerUser(req.body);
  logger.info(`User registered successfully: ${user.email}`);
  res.status(201).json({ message: "User registered successfully", user });
}

export async function loginUserHandler(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }
  const { user, accessToken, refreshToken } = await loginUser(email, password);
  logger.info(`User logged in successfully: ${user.email}`);

  return res
    .cookie("accessToken", accessToken, accessTokenOptions)
    .cookie("refreshToken", refreshToken, refreshTokenOptions)
    .status(200)
    .json({
      message: "User logged in successfully",
      user,
    });
}
