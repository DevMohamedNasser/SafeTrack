import express, { Express, Request, Response } from "express";
import helmet from "helmet";
import cors from "cors";
import { authRouter, userRouter } from "./Modules";
import connectDB from "./DB/connection";
import { env } from "./Config/config.service";
import chalk from "chalk";
import { corsOptions } from "./Utils/cors/cors";
import limiter from "./Middlewares/rateLimit.middleware";
import {
  globalErrorHandler,
  NotFoundException,
} from "./Utils/response/error.response";

const bootstrap = async (): Promise<void> => {
  const app: Express = express();

  app.use(helmet(), cors(corsOptions), limiter);
  app.use(express.json());
  await connectDB();

  app.get("/", (req, res) => {
    return res
      .status(200)
      .json({ message: `Welcome to ${process.env.APP_NAME} ya handasaa` });
  });

  app.use("/api/v1/auth", authRouter);
  app.use("/api/v1/user", userRouter);

  app.use("/:dummy", (req: Request, res: Response) => {
    throw new NotFoundException("Not Found Handler!!!");
  });

  app.use(globalErrorHandler);

  app.listen(env.PORT, () =>
    console.log(
      chalk.bgGreen(`Server is running on http://127.0.0.1:${env.PORT}`),
    ),
  );
};

export default bootstrap;
