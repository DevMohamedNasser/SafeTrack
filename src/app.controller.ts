import mqtt, { MqttClient } from "mqtt";
import express, { Express, Request, Response } from "express";
import helmet from "helmet";
import cors from "cors";
import { isValidObjectId } from "mongoose";
import chalk from "chalk";
import { authRouter, deviceRouter, userRouter } from "./Modules";
import connectDB from "./DB/connection";
import { env } from "./Config/config.service";
import { corsOptions } from "./Utils/cors/cors";
import limiter from "./Middlewares/rateLimit.middleware";
import {
  globalErrorHandler,
  NotFoundException,
} from "./Utils/response/error.response";
import EMQXConnection from "./EMQX/emqx.connection";
import { sensorReadingModel } from "./DB/Models/sensorReading.model";
import { deviceModel } from "./DB/Models/device.model";
import { DeviceStatusEnum } from "./Utils/enums/device.enum";

const SENSOR_TOPIC_FILTER = "safatrack/+/sensors";

// ---------- Helpers ----------
const isNum = (v: unknown): v is number =>
  typeof v === "number" && Number.isFinite(v);

const isBool = (v: unknown): v is boolean => typeof v === "boolean";

const parseReading = (p: any) => {
  if (
    !isNum(p?.ax) ||
    !isNum(p?.ay) ||
    !isNum(p?.az) ||
    !isNum(p?.accMag) ||
    !isNum(p?.gx) ||
    !isNum(p?.gy) ||
    !isNum(p?.gz) ||
    !isNum(p?.temperature) ||
    !isNum(p?.heartRate) ||
    !isNum(p?.spo2) ||
    !isNum(p?.ir) ||
    !isNum(p?.pi) ||
    !isBool(p?.fingerOn) ||
    !isBool(p?.mpuOk) ||
    !isBool(p?.maxOk) ||
    !isNum(p?.rssi) ||
    !isNum(p?.uptime)
  ) {
    return null;
  }

  return {
    ax: p.ax,
    ay: p.ay,
    az: p.az,
    accMag: p.accMag,
    gx: p.gx,
    gy: p.gy,
    gz: p.gz,
    temperature: p.temperature,
    heartRate: p.heartRate,
    spo2: p.spo2,
    ir: p.ir,
    pi: p.pi,
    fingerOn: p.fingerOn,
    mpuOk: p.mpuOk,
    maxOk: p.maxOk,
    rssi: p.rssi,
    uptime: p.uptime,
  };
};

// ---------- MQTT ----------
const startMqtt = (): MqttClient => {
  const client = mqtt.connect(`mqtts://${env.MQTT_HOST}:${env.MQTT_PORT}`, {
    username: env.MQTT_USERNAME,
    password: env.MQTT_PASSWORD,
    reconnectPeriod: 5000,
    connectTimeout: 30000,
    clean: true,
  });

  client.on("connect", () => {
    console.log(chalk.green("MQTT Connected Successfully"));

    client.subscribe(SENSOR_TOPIC_FILTER, { qos: 0 }, (err, granted) => {
      if (err) {
        console.error("MQTT Subscribe Error:", err.message);
        return;
      }
      console.log("Subscription Granted:", granted);
    });
  });

  client.on("message", async (topic, message) => {
    try {
      // 1) Parse
      let payload: any;
      try {
        payload = JSON.parse(message.toString());
      } catch {
        console.error(chalk.red("Invalid JSON payload on topic:"), topic);
        return;
      }

      // 2) Validate deviceId
      const deviceId = payload?.deviceId;
      if (typeof deviceId !== "string" || !isValidObjectId(deviceId)) {
        console.error(chalk.red("Missing/invalid deviceId in payload"));
        return;
      }

      // 3) Topic must match payload.deviceId (anti-spoofing)
      //    topic = safatrack/<deviceId>/sensors
      const topicDeviceId = topic.split("/")[1];
      if (topicDeviceId !== deviceId) {
        console.error(
          chalk.red("Topic/deviceId mismatch:"),
          topicDeviceId,
          "!=",
          deviceId,
        );
        return;
      }

      // 4) Device must exist and be active
      const device = await deviceModel.findById(deviceId);
      if (!device) {
        console.error(chalk.red("DEVICE NOT FOUND:"), deviceId);
        return;
      }
      if (device.status !== DeviceStatusEnum.Active) {
        console.warn(chalk.yellow("Device is not active:"), deviceId);
        return;
      }

      // 5) Validate + save reading
      const data = parseReading(payload);
      if (!data) {
        console.error(chalk.red("Invalid sensor fields in payload"), deviceId);
        return;
      }

      const reading = await sensorReadingModel.create({
        deviceId: device._id,
        ownerId: device.ownerId,
        ...data,
      });

      console.log(chalk.green("READING SAVED"), reading._id.toString());

      console.log(chalk.green("READING SAVED"), reading._id.toString());
    } catch (error) {
      console.error(chalk.red("FAILED TO PROCESS MQTT MESSAGE"));
      if (error instanceof Error) {
        console.error(error.name, "-", error.message);
      } else {
        console.error(error);
      }
    }
  });

  client.on("error", (error) => console.error("MQTT ERROR:", error.message));
  client.on("reconnect", () => console.log("MQTT Reconnecting..."));
  client.on("offline", () => console.log("MQTT Offline"));
  client.on("close", () => console.log("MQTT Connection Closed"));

  return client;
};

// ---------- Bootstrap ----------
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

  startMqtt();
};

export default bootstrap;
