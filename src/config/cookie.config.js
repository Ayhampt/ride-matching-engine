import { cookieConfig } from "../config/index.js";

const baseCookieOptions = {
  httpOnly: true,
  secure: cookieConfig.NODE_ENV === "production",
  sameSite: "strict",
};

export const accessTokenOptions = {
  ...baseCookieOptions,
  maxAge: 15 * 60 * 1000,
};

export const refreshTokenOptions = {
  ...baseCookieOptions,
  maxAge: 7 * 24 * 60 * 60 * 1000,

};
