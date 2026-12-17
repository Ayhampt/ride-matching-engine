import express from "express";
import { requireAuth, requireRole } from "../../middlewares/auth.middleware.js";
import { updateLocationHandler } from "../../controllers/driver.controller.js";
import { updateBookingStatusHandler } from "../../controllers/driver.controller.js";
export const driverRouter = express.Router();

driverRouter.post(
  "/location",
  requireAuth,
  requireRole("driver"),
  updateLocationHandler,
);

driverRouter.post(
  "/confirm",
  requireAuth,
  requireRole("driver"),
  updateBookingStatusHandler,
);
