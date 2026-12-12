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
exports.deviceModel = exports.deviceSchema = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const device_enum_1 = require("../../Utils/enums/device.enum");
const encryption_security_1 = require("../../Utils/Security/encryption.security");
exports.deviceSchema = new mongoose_1.Schema({
    ownerId: {
        type: mongoose_1.Types.ObjectId,
        ref: "User",
        unique: true,
        required: true,
    },
    clientId: {
        type: String,
        unique: true,
        required: true,
    },
    mqttUsername: {
        type: String,
        unique: true,
        required: true,
    },
    mqttPassword: {
        type: String,
        select: false,
        required: true,
    },
    status: {
        type: String,
        enum: Object.values(device_enum_1.DeviceStatusEnum),
        default: device_enum_1.DeviceStatusEnum.Active,
    },
    invitedUsers: [
        {
            type: mongoose_1.Types.ObjectId,
            ref: "User",
            default: [],
        },
    ],
    caregivers: [
        {
            type: mongoose_1.Types.ObjectId,
            ref: "User",
            default: [],
        },
    ],
    lastSeen: Date,
    firmwareVersion: String,
}, {
    timestamps: true,
    toJSON: {
        transform(doc, ret) {
            delete ret.mqttPassword;
            return ret;
        },
    },
});
exports.deviceSchema.index({ caregivers: 1 });
exports.deviceSchema.pre("save", async function () {
    if (this.isModified("mqttPassword"))
        this.mqttPassword = (0, encryption_security_1.encrypt)(this.mqttPassword);
    this.wasNew = this.isNew;
});
exports.deviceModel = mongoose_1.default.models.Device || mongoose_1.default.model("Device", exports.deviceSchema);
