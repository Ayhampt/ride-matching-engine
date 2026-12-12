import { v4 as uuidv4 } from "uuid";
import { asyncLocalStorage } from "../utils/helper/request.helper.js";

export const attachCorrelationId = (req, res, next) => {
  const corrrelationId = uuidv4;

  req.header["X-Correlation-ID"] = corrrelationId;

  asyncLocalStorage.run({ correlationId: corrrelationId }, () => {
    next();
  });
};
