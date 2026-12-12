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
  ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET,
  REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET,
  ACCESS_EXPIRES_IN: process.env.ACCESS_TOKEN_EXPIRES_IN || "15m",
  REFRESH_EXPIRES_IN: process.env.REFRESH_TOKEN_EXPIRES_IN || "7d",
  ISSUER: process.env.JWT_ISSUER || "uber-backend",
  AUDIENCE: process.env.JWT_AUDIENCE || "uber-clients",
};

export const cookieConfig = {
  NODE_ENV : process.env.NODE_ENV || "development",
};