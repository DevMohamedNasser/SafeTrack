"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const user_model_1 = require("../../DB/Models/user.model");
const error_response_1 = require("../../Utils/response/error.response");
const device_model_1 = require("../../DB/Models/device.model");
const device_enum_1 = require("../../Utils/enums/device.enum");
class DeviceService {
    constructor() { }
    addDevice = async (req, res) => {
        const { userId, clientId, mqttUsername, } = req.body;
        if (!(0, mongoose_1.isValidObjectId)(userId))
            throw new error_response_1.BadRequestException("Invalid userId");
        const user = await user_model_1.userModel.findById(userId);
        if (!user)
            throw new error_response_1.NotFoundException("User not found");
        // كل يوزر له ساعة واحدة بس
        const userDevice = await device_model_1.deviceModel.findOne({ ownerId: user._id });
        if (userDevice)
            throw new error_response_1.BadRequestException("User already has a device");
        // clientId لازم يكون unique (لو اتكرر EMQX هيفصل الساعة التانية)
        const clientIdTaken = await device_model_1.deviceModel.findOne({ clientId });
        if (clientIdTaken)
            throw new error_response_1.BadRequestException("clientId is already used by another device");
        // نفس الـ MQTT username ما ينفعش يتشارك بين ساعتين
        const usernameTaken = await device_model_1.deviceModel.findOne({ mqttUsername });
        if (usernameTaken)
            throw new error_response_1.BadRequestException("mqttUsername is already used by another device");
        const device = await device_model_1.deviceModel.create({
            ownerId: user._id,
            clientId,
            mqttUsername,
            status: device_enum_1.DeviceStatusEnum.Active,
        });
        // الـ device.id ده هو اللي يتحط في DEVICE_ID في كود الـ ESP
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
