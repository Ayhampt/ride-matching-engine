import User from "../models/user.model.js";

export async function createUser(userData) {
  const user = new User(userData);
  return user.save();
}

export async function getUserByEmail(email) {
  return User.findOne({ email }).select("+password");
}

export async function storeRefreshToken(userId, token) {
  await User.findByIdAndUpdate(userId, { refreshToken: token });
}
