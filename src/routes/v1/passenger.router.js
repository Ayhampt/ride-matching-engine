import express from "express";
import { createBookingHandler } from "../../controllers/passenger.controller.js";
import { requireAuth, requireRole } from "../../middlewares/auth.middleware.js";

export const passengerRouter = express.Router();

passengerRouter.post(
  "/ride",
  requireAuth,
  requireRole("passenger"),
  createBookingHandler,
);
