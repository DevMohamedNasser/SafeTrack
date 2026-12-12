"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user_model_1 = require("../../DB/Models/user.model");
const error_response_1 = require("../../Utils/response/error.response");
const device_model_1 = require("../../DB/Models/device.model");
const device_enum_1 = require("../../Utils/enums/device.enum");
class DeviceService {
    constructor() { }
    addDevice = async (req, res) => {
        const { userId, clientId, mqttUsername, mqttPassword, } = req.body;
        const user = await user_model_1.userModel.findById(userId);
        if (!user)
            throw new error_response_1.NotFoundException("User not found");
        const existingDevice = await device_model_1.deviceModel.findOne({ ownerId: user._id });
        if (existingDevice)
            throw new error_response_1.BadRequestException("User already has a device");
        const device = await device_model_1.deviceModel.create({
            ownerId: user._id,
            clientId,
            mqttUsername,
            mqttPassword,
            status: device_enum_1.DeviceStatusEnum.Active,
        });
        return res.status(201).json({
            message: "Device data stored",
            device: {
                id: device._id,
                ownerId: device.ownerId,
                clientId: device.clientId,
                mqttUsername: device.mqttUsername,
                status: device.status,
            },
        });
    };
}
exports.default = new DeviceService();
