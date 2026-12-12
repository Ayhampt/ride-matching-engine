import { registerUserHandler , loginUserHandler } from "../../controllers/auth.controller.js";
import express from "express";

export const authRouter = express.Router();

authRouter.post("/register", registerUserHandler);
authRouter.post("/login",loginUserHandler);


