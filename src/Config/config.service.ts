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
};
