import express from "express";
import { healthCheckRouter } from "./healthcheck.router.js";
import { authRouter } from "./auth.router.js";

export const v1Router = express.Router();

v1Router.use("/healthcheck", healthCheckRouter);
v1Router.use("/auth", authRouter);