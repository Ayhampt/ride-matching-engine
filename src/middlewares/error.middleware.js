import { AppError } from "../utils/error/app.error.js";

export const appErrorHandler = (err, req, res, next) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: "error",
      message: err.message,
    });
  }
  next(err);
};

export const genericErrorHandler = (err, req, res, next) => {
  res.status(500).json({
    status: "error",
    message: "Internal Server Error",
  });
};
