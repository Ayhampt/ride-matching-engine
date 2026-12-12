import express from "express";
import { healthCheckRouter } from "./healthcheck.router.js";

export const v1Router = express.Router();

v1Router.use("/healthcheck", healthCheckRouter);