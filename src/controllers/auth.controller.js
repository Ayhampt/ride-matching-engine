import {
  registerUser,
  loginUser,
  refreshAccessToken,
  logoutUser,
} from "../services/auth.service.js";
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

  const publicUser = {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    location: user.location,
  };

  return res
    .cookie("accessToken", accessToken, accessTokenOptions)
    .cookie("refreshToken", refreshToken, refreshTokenOptions)
    .status(200)
    .json({
      message: "User logged in successfully",
      user: publicUser,
    });
}

export async function refreshAccessTokenHandler(req, res) {
  const incomingRefreshToken = req.cookies.refreshToken;

  if (!incomingRefreshToken) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  const { accessToken } = await refreshAccessToken(incomingRefreshToken);
  res.cookie("accessToken", accessToken, accessTokenOptions).status(200).json({
    message: "Access token refreshed successfully",
  });
}

export async function logoutUserHandler(req, res) {
  await logoutUser();
  res.clearCookie("accessToken", accessTokenOptions);
  res.clearCookie("refreshToken", refreshTokenOptions).status(200).json({
    message: "logged out successfully",
  });
}
