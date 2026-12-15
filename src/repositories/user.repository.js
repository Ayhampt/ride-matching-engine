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

export async function getUserByRefreshToken(token) {
  return User.findOne({ refreshToken: token });
}

export async function getUserByRefreshTokenAndSetToNull (refreshToken) {
  return User.findOneAndUpdate(refreshToken,{refreshToken:null})
}

export async function getUserById(userId) {
  return User.findById(userId);
}

export async function updateLocation(driverId, location) {
  return User.findByIdAndUpdate(driverId, { location }, { new: true });
}