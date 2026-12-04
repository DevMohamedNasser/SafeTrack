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
};
