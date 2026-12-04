import { rateLimit } from "express-rate-limit";
import { env } from "../Config/config.service";

const limiter = rateLimit({
  windowMs: env.WINDOW_MS,
  limit: env.RATE_LIMIT,
  message: {
    status: 429,
    message: "Too Many Requests, plz try later",
  },
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

export default limiter;
