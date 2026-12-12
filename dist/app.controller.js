"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mqtt_1 = __importDefault(require("mqtt"));
const express_1 = __importDefault(require("express"));
const helmet_1 = __importDefault(require("helmet"));
const cors_1 = __importDefault(require("cors"));
const Modules_1 = require("./Modules");
const connection_1 = __importDefault(require("./DB/connection"));
const config_service_1 = require("./Config/config.service");
const chalk_1 = __importDefault(require("chalk"));
const cors_2 = require("./Utils/cors/cors");
const rateLimit_middleware_1 = __importDefault(require("./Middlewares/rateLimit.middleware"));
const error_response_1 = require("./Utils/response/error.response");
const emqx_connection_1 = __importDefault(require("./EMQX/emqx.connection"));
const sensorReading_model_1 = require("./DB/Models/sensorReading.model");
const device_model_1 = require("./DB/Models/device.model");
const bootstrap = async () => {
    const app = (0, express_1.default)();
    app.use((0, helmet_1.default)(), (0, cors_1.default)(cors_2.corsOptions), rateLimit_middleware_1.default);
    app.use(express_1.default.json());
    await (0, connection_1.default)();
    await (0, emqx_connection_1.default)();
    app.get("/", (req, res) => {
        return res
            .status(200)
            .json({ message: `Welcome to ${process.env.APP_NAME} ya handasaa` });
    });
    app.use("/api/v1/auth", Modules_1.authRouter);
    app.use("/api/v1/user", Modules_1.userRouter);
    app.use("/api/v1/device", Modules_1.deviceRouter);
    app.use("/:dummy", (req, res) => {
        throw new error_response_1.NotFoundException("Not Found Handler!!!");
    });
    app.use(error_response_1.globalErrorHandler);
    app.listen(config_service_1.env.PORT, () => console.log(chalk_1.default.bgGreen(`Server is running on http://127.0.0.1:${config_service_1.env.PORT}`)));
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
    const client = mqtt_1.default.connect(`mqtts://${config_service_1.env.MQTT_HOST}:${config_service_1.env.MQTT_PORT}`, {
        username: config_service_1.env.MQTT_USERNAME,
        password: config_service_1.env.MQTT_PASSWORD,
    });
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
            const device = await device_model_1.deviceModel.findOne({ clientId: payload.deviceId });
            if (!device) {
                console.warn("Reading from unregistered device:", payload.deviceId);
                return;
            }
            await sensorReading_model_1.sensorReadingModel.create({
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
        }
        catch (error) {
            console.error("Failed to store MQTT reading:", error);
        }
    });
};
exports.default = bootstrap;
