"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mqtt_1 = __importDefault(require("mqtt"));
const express_1 = __importDefault(require("express"));
const helmet_1 = __importDefault(require("helmet"));
const cors_1 = __importDefault(require("cors"));
const mongoose_1 = require("mongoose");
const chalk_1 = __importDefault(require("chalk"));
const Modules_1 = require("./Modules");
const connection_1 = __importDefault(require("./DB/connection"));
const config_service_1 = require("./Config/config.service");
const cors_2 = require("./Utils/cors/cors");
const rateLimit_middleware_1 = __importDefault(require("./Middlewares/rateLimit.middleware"));
const error_response_1 = require("./Utils/response/error.response");
const emqx_connection_1 = __importDefault(require("./EMQX/emqx.connection"));
const sensorReading_model_1 = require("./DB/Models/sensorReading.model");
const device_model_1 = require("./DB/Models/device.model");
const device_enum_1 = require("./Utils/enums/device.enum");
const SENSOR_TOPIC_FILTER = "safatrack/+/sensors";
// ---------- Helpers ----------
const isNum = (v) => typeof v === "number" && Number.isFinite(v);
const isBool = (v) => typeof v === "boolean";
const parseReading = (p) => {
    if (!isNum(p?.ax) ||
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
        !isNum(p?.uptime)) {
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
const startMqtt = () => {
    const client = mqtt_1.default.connect(`mqtts://${config_service_1.env.MQTT_HOST}:${config_service_1.env.MQTT_PORT}`, {
        username: config_service_1.env.MQTT_USERNAME,
        password: config_service_1.env.MQTT_PASSWORD,
        reconnectPeriod: 5000,
        connectTimeout: 30000,
        clean: true,
    });
    client.on("connect", () => {
        console.log(chalk_1.default.green("MQTT Connected Successfully"));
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
            let payload;
            try {
                payload = JSON.parse(message.toString());
            }
            catch {
                console.error(chalk_1.default.red("Invalid JSON payload on topic:"), topic);
                return;
            }
            // 2) Validate deviceId
            const deviceId = payload?.deviceId;
            if (typeof deviceId !== "string" || !(0, mongoose_1.isValidObjectId)(deviceId)) {
                console.error(chalk_1.default.red("Missing/invalid deviceId in payload"));
                return;
            }
            // 3) Topic must match payload.deviceId (anti-spoofing)
            //    topic = safatrack/<deviceId>/sensors
            const topicDeviceId = topic.split("/")[1];
            if (topicDeviceId !== deviceId) {
                console.error(chalk_1.default.red("Topic/deviceId mismatch:"), topicDeviceId, "!=", deviceId);
                return;
            }
            // 4) Device must exist and be active
            const device = await device_model_1.deviceModel.findById(deviceId);
            if (!device) {
                console.error(chalk_1.default.red("DEVICE NOT FOUND:"), deviceId);
                return;
            }
            if (device.status !== device_enum_1.DeviceStatusEnum.Active) {
                console.warn(chalk_1.default.yellow("Device is not active:"), deviceId);
                return;
            }
            // 5) Validate + save reading
            const data = parseReading(payload);
            if (!data) {
                console.error(chalk_1.default.red("Invalid sensor fields in payload"), deviceId);
                return;
            }
            const reading = await sensorReading_model_1.sensorReadingModel.create({
                deviceId: device._id,
                ownerId: device.ownerId,
                ...data,
            });
            console.log(chalk_1.default.green("READING SAVED"), reading._id.toString());
            console.log(chalk_1.default.green("READING SAVED"), reading._id.toString());
        }
        catch (error) {
            console.error(chalk_1.default.red("FAILED TO PROCESS MQTT MESSAGE"));
            if (error instanceof Error) {
                console.error(error.name, "-", error.message);
            }
            else {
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
    startMqtt();
};
exports.default = bootstrap;
