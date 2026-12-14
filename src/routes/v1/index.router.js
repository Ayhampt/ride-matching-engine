import express from "express";
import { healthCheckRouter } from "./healthcheck.router.js";
import { authRouter } from "./auth.router.js";
import { passengerRouter } from "./passenger.router.js";
import { requireAuth } from "../../middlewares/auth.middleware.js";

export const v1Router = express.Router();

v1Router.use("/healthcheck", healthCheckRouter);
v1Router.use("/auth", authRouter);
v1Router.use("/passenger",requireAuth, passengerRouter);
