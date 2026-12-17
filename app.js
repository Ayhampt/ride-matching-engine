import express from "express";
import {
  appErrorHandler,
  genericErrorHandler,
} from "./src/middlewares/error.middleware.js";
import { attachCorrelationId } from "./src/middlewares/correlation.middleware.js";
import { v1Router } from "./src/routes/v1/index.router.js";
import cookieParser from "cookie-parser";
import cors from "cors";
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(cors({ origin: "http://localhost:3001", credentials: true }));

app.use(attachCorrelationId);
app.use("/api/v1", v1Router);

app.use(appErrorHandler);
app.use(genericErrorHandler);

export default app;
