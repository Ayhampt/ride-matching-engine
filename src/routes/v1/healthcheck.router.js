import { healthCheckHandler } from "../../controllers/healthcheck.controller.js";
import express from "express";

export const healthCheckRouter = express.Router();

healthCheckRouter.get("/", healthCheckHandler);
