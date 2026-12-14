import express from "express";
import { createBookingHandler } from "../../controllers/passenger.controller.js";

export const passengerRouter = express.Router();

passengerRouter.post("/ride",createBookingHandler);