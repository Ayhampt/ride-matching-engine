import logger from "../config/logger.config.js";

export const healthCheckHandler = async (req, res) => {
  logger.info("Health check endpoint called");
  res.status(200).json({ status: "OK", message: "Service is healthy" });
};

