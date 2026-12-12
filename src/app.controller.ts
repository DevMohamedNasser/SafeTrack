import mqtt from "mqtt";
import express, { Express, Request, Response } from "express";
import helmet from "helmet";
import cors from "cors";
import { authRouter, deviceRouter, userRouter } from "./Modules";
import connectDB from "./DB/connection";
import { env } from "./Config/config.service";
import chalk from "chalk";
import { corsOptions } from "./Utils/cors/cors";
import limiter from "./Middlewares/rateLimit.middleware";
import {
  globalErrorHandler,
  NotFoundException,
} from "./Utils/response/error.response";
import EMQXConnection from "./EMQX/emqx.connection";
import { sensorReadingModel } from "./DB/Models/sensorReading.model";
import { deviceModel } from "./DB/Models/device.model";

const bootstrap = async (): Promise<void> => {
  const app: Express = express();

  app.use(helmet(), cors(corsOptions), limiter);
  app.use(express.json());
  await connectDB();
  await EMQXConnection();

  app.get("/", (req, res) => {
    return res
      .status(200)
      .json({ message: `Welcome to ${process.env.APP_NAME} ya handasaa` });
  });

  app.use("/api/v1/auth", authRouter);
  app.use("/api/v1/user", userRouter);
  app.use("/api/v1/device", deviceRouter);

  app.use("/:dummy", (req: Request, res: Response) => {
    throw new NotFoundException("Not Found Handler!!!");
  });

  app.use(globalErrorHandler);

  app.listen(env.PORT, () =>
    console.log(
      chalk.bgGreen(`Server is running on http://127.0.0.1:${env.PORT}`),
    ),
  );
/*
const client = mqtt.connect(
  `mqtts://${env.MQTT_HOST}:${env.MQTT_PORT}`,
  {
    username: env.MQTT_USERNAME,
    password: env.MQTT_PASSWORD,
  },
);

client.on("connect", () => {
  console.log("MQTT connected");

  client.subscribe("safetrack/sensors", (err, granted) => {
    if (err) {
      console.error("MQTT subscribe failed:", err.message);
      return;
    }

    console.log("Subscribed:", granted);
  });
});

client.on("message", (topic, message) => {
  console.log("MQTT message:", topic, message.toString());
});

client.on("error", (err) => {
  console.error("MQTT error:", err.message);
});

client.on("reconnect", () => console.log("MQTT reconnecting"));
client.on("offline", () => console.log("MQTT offline")); */

const client = mqtt.connect(
  `mqtts://${env.MQTT_HOST}:${env.MQTT_PORT}`,
  {
    username: env.MQTT_USERNAME,
    password: env.MQTT_PASSWORD,
  },
);

client.on("connect", () => {
  console.log("MQTT connected");

  client.subscribe("safetrack/sensors", (err, granted) => {
    if (err) {
      console.error("MQTT subscribe failed:", err.message);
      return;
    }

    console.log("Subscribed:", granted);
  });
});

client.on("message", async (_topic, message) => {
  try {
    const payload = JSON.parse(message.toString());
    const device = await deviceModel.findOne({ clientId: payload.deviceId });

    if (!device) {
      console.warn("Reading from unregistered device:", payload.deviceId);
      return;
    }

    await sensorReadingModel.create({
  deviceId: device._id,
  ownerId: device.ownerId,

  ax: payload.ax,
  ay: payload.ay,
  az: payload.az,
  accMag: payload.accMag,

  gx: payload.gx,
  gy: payload.gy,
  gz: payload.gz,

  temperature: payload.temperature,
  heartRate: payload.heartRate,
  spo2: payload.spo2,
  ir: payload.ir,
  pi: payload.pi,
  fingerOn: payload.fingerOn,
  mpuOk: payload.mpuOk,
  maxOk: payload.maxOk,
  rssi: payload.rssi,
  uptime: payload.uptime,
});
  } catch (error) {
    console.error("Failed to store MQTT reading:", error);
  }
});
};

export default bootstrap;
