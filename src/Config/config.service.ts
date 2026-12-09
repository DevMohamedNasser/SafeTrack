import dotenv from "dotenv";
import { resolve } from "node:path";

dotenv.config({ path: resolve("./Config/dev.env") });

export const env = {
  PORT: Number(process.env.PORT),
  MODE: process.env.MODE || "DEVELOPMENT",
  APP_NAME: process.env.APP_NAME || "SafeTrack",
  DB_URI: process.env.DB_URI as string,

  // Encryption Key
  ENC_KEY: process.env.ENC_KEY as string,

  // Hash
  SALT: Number(process.env.SALT),

  //   White List Origin
  WHITE_LIST: process.env.WHITE_LIST as string,

  //   Rate Limiter
  WINDOW_MS: Number(process.env.WINDOW_MS),
  RATE_LIMIT: Number(process.env.RATE_LIMIT),

  // Send Email
  EMAIL_USERNAME: process.env.EMAIL_USERNAME,
  EMAIL_PASSWORD: process.env.EMAIL_PASSWORD,

  // Tokens
  ACCESS_TOKEN_USER_SIGNATURE: process.env
    .ACCESS_TOKEN_USER_SIGNATURE as string,
  REFRESH_TOKEN_USER_SIGNATURE: process.env
    .REFRESH_TOKEN_USER_SIGNATURE as string,
  ACCESS_TOKEN_USER_EXPIRES_IN: Number(
    process.env.ACCESS_TOKEN_USER_EXPIRES_IN,
  ),
  REFRESH_TOKEN_USER_EXPIRES_IN: Number(
    process.env.REFRESH_TOKEN_USER_EXPIRES_IN,
  ),

  ACCESS_TOKEN_ADMIN_SIGNATURE: process.env
    .ACCESS_TOKEN_ADMIN_SIGNATURE as string,
  REFRESH_TOKEN_ADMIN_SIGNATURE: process.env
    .REFRESH_TOKEN_ADMIN_SIGNATURE as string,
  ACCESS_TOKEN_ADMIN_EXPIRES_IN: Number(
    process.env.ACCESS_TOKEN_ADMIN_EXPIRES_IN,
  ),
  REFRESH_TOKEN_ADMIN_EXPIRES_IN: Number(
    process.env.REFRESH_TOKEN_ADMIN_EXPIRES_IN,
  ),

  // Google OAuth
  CLIENT_ID: process.env.CLIENT_ID as string,
};
