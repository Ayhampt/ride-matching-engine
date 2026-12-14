import { v4 as uuidv4 } from "uuid";
import { asyncLocalStorage } from "../utils/helper/request.helper.js";

export const attachCorrelationId = (req, res, next) => {
  const correlationId = uuidv4();

  res.setHeader("X-Correlation-ID", correlationId);

  asyncLocalStorage.run({ correlationId }, () => {
    next();
  });
};
