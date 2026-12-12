import User from "../models/user.model.js";

async function createUser(userData) {
  const user = new User(userData);
  return user.save();
}

async function getUserByEmail(email) {
  return User.findOne({ email }).select("+password");
}

async function storeRefreshToken(userId, refreshToken) {
  return User.updateOne(
    {_id: userId},
    {$set: {refreshToken}}
  );
}

