import Redis from "ioredis";
import logger from "./logger.config.js";

const redisConfig = {
  host: process.env.REDIS_HOST || "localhost",
  port: Number(process.env.REDIS_PORT) || 6379,
  maxRetriesPerRequest: null,
};

export const redis = new Redis(redisConfig);

redis.on("connect", () => {
  console.log("Redis connected successfully");
});

redis.on("error", (error) => {
  console.log("error in connection", error);
});

export const createNewRedisConnection = () => {
  return new Redis(redisConfig);
};
