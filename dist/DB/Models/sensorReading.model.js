"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.userModel = exports.sensorReadingModel = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const sensorReadingSchema = new mongoose_1.Schema({
    deviceId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Device",
        required: true,
    },
    ownerId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    ax: Number,
    ay: Number,
    az: Number,
    accMag: Number,
    gx: Number,
    gy: Number,
    gz: Number,
    temperature: Number,
    heartRate: Number,
    spo2: Number,
    ir: Number,
    pi: Number,
    fingerOn: Boolean,
    mpuOk: Boolean,
    maxOk: Boolean,
    rssi: Number,
    uptime: Number,
}, {
    timestamps: true,
    collection: "sensor_readings",
});
// sensorReadingSchema.index({ deviceId: 1, createdAt: -1 });
// sensorReadingSchema.index({ ownerId: 1, createdAt: -1 });
exports.sensorReadingModel = mongoose_1.models.SensorReading ||
    (0, mongoose_1.model)("SensorReading", sensorReadingSchema);
exports.userModel = mongoose_1.default.models.User ||
    mongoose_1.default.model("User", sensorReadingSchema);
