import winston from "winston";
import { getCorrelationId } from "../utils/helper/request.helper.js";
import DailyRotateFile from "winston-daily-rotate-file";

const logger = winston.createLogger({
  format: winston.format.combine(
    winston.format.timestamp({ format: "MM-DD-YYYY HH:mm:ss" }), // how the timestamp should be formatted
    winston.format.printf(
      ({ level, message, timestamp }) =>
        `${timestamp} [${level}] [${getCorrelationId() ?? "system"}] ${message}`,
    ),
  ),
  transports: [
    new winston.transports.Console(),
    new DailyRotateFile({
      filename: "logs/%DATE%-app.log", // The file name pattern
      datePattern: "YYYY-MM-DD", // The date format
      maxSize: "20m", // The maximum size of the log file
      maxFiles: "14d", // The maximum number of log files to keep
    }),
    // TODO: add logic to integrate and save logs in mongo
  ],
});

export default logger;
