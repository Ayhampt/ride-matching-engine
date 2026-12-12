import dotenv from "dotenv";

function loadEnv() {
  dotenv.config();
  console.log("environment variables loaded");
}

loadEnv();

export const serverConfig = {
  PORT: process.env.PORT,
};

export const dbConfig = {
  MONGO_URI: process.env.MONGO_URI
}

export const jwtConfig = {
  SECRET: process.env.JWT_SECRET,
  REFRESH_SECRET: process.env.JWT_REFRESH_SECRET,
  ACCESS_EXPIRES_IN: process.env.JWT_ACCESS_EXPIRES_IN || process.env.JWT_EXPIRES_IN || "15m",
  REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN || "7d",
  ISSUER: process.env.JWT_ISSUER || "uber-backend",
  AUDIENCE: process.env.JWT_AUDIENCE || "uber-clients",
};