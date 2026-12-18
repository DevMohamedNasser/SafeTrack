"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sensorReadingModel = void 0;
const mongoose_1 = require("mongoose");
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
