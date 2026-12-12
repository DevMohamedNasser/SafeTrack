"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
const node_path_1 = require("node:path");
dotenv_1.default.config({ path: (0, node_path_1.resolve)("./Config/dev.env") });
exports.env = {
    PORT: Number(process.env.PORT),
    MODE: process.env.MODE || "DEVELOPMENT",
    APP_NAME: process.env.APP_NAME || "SafeTrack",
    DB_URI: process.env.DB_URI,
    // Encryption Key
    ENC_KEY: process.env.ENC_KEY,
    // Hash
    SALT: Number(process.env.SALT),
    //   White List Origin
    WHITE_LIST: process.env.WHITE_LIST,
    //   Rate Limiter
    WINDOW_MS: Number(process.env.WINDOW_MS),
    RATE_LIMIT: Number(process.env.RATE_LIMIT),
    // Send Email
    EMAIL_USERNAME: process.env.EMAIL_USERNAME,
    EMAIL_PASSWORD: process.env.EMAIL_PASSWORD,
    // Tokens
    ACCESS_TOKEN_USER_SIGNATURE: process.env
        .ACCESS_TOKEN_USER_SIGNATURE,
    REFRESH_TOKEN_USER_SIGNATURE: process.env
        .REFRESH_TOKEN_USER_SIGNATURE,
    ACCESS_TOKEN_USER_EXPIRES_IN: Number(process.env.ACCESS_TOKEN_USER_EXPIRES_IN),
    REFRESH_TOKEN_USER_EXPIRES_IN: Number(process.env.REFRESH_TOKEN_USER_EXPIRES_IN),
    ACCESS_TOKEN_ADMIN_SIGNATURE: process.env
        .ACCESS_TOKEN_ADMIN_SIGNATURE,
    REFRESH_TOKEN_ADMIN_SIGNATURE: process.env
        .REFRESH_TOKEN_ADMIN_SIGNATURE,
    ACCESS_TOKEN_ADMIN_EXPIRES_IN: Number(process.env.ACCESS_TOKEN_ADMIN_EXPIRES_IN),
    REFRESH_TOKEN_ADMIN_EXPIRES_IN: Number(process.env.REFRESH_TOKEN_ADMIN_EXPIRES_IN),
    // Google OAuth
    CLIENT_ID: process.env.CLIENT_ID,
    // EMQX Broker
    MQTT_HOST: process.env.MQTT_HOST,
    MQTT_PORT: process.env.MQTT_PORT,
    EMQX_API_BASE_URL: process.env.EMQX_API_BASE_URL,
    EMQX_APP_ID: process.env.EMQX_APP_ID,
    EMQX_APP_SECRET: process.env.EMQX_APP_SECRET,
    MQTT_USERNAME: process.env.MQTT_USERNAME,
    MQTT_PASSWORD: process.env.MQTT_PASSWORD,
};
