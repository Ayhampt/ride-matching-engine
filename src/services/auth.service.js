import {
  createUser,
  getUserByEmail,
  storeRefreshToken,
} from "../repositories/user.repository.js";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../utils/helper/jwt.js";

export async function registerUser(userData) {
  try {
    const user = await createUser(userData);
    return user
  } catch (error) {
    throw new Error("Error registering user: " + error.message);
  }
}

export async function loginUser(email, password) {
  const user = await getUserByEmail(email);
  if (!user) {
    throw new Error("User not found");
  }
  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    throw new Error("Invalid password");
  }

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);
  await storeRefreshToken(user._id, refreshToken);

  return { user, accessToken, refreshToken };
}
