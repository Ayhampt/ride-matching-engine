import express from "express"
import { requireAuth } from "../../middlewares/auth.middleware.js";
import { updateLocationHandler } from "../../controllers/driver.controller.js";

export const driverRouter = express.Router();

driverRouter.post('/location',requireAuth,updateLocationHandler)