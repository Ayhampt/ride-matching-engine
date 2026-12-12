import { registerUserHandler , loginUserHandler, refreshAccessTokenHandler } from "../../controllers/auth.controller.js";
import express from "express";

export const authRouter = express.Router();

authRouter.post("/register", registerUserHandler);
authRouter.post("/login",loginUserHandler);
authRouter.post("/refresh", refreshAccessTokenHandler);


