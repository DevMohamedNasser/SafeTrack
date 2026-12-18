import { Request, Response } from "express";
import { isValidObjectId } from "mongoose";
import { IAddDeviceSchemaDTO } from "./device.dto";
import { userModel } from "../../DB/Models/user.model";
import {
  BadRequestException,
  NotFoundException,
} from "../../Utils/response/error.response";
import { deviceModel } from "../../DB/Models/device.model";
import { DeviceStatusEnum } from "../../Utils/enums/device.enum";

class DeviceService {
  constructor() {}

  addDevice = async (req: Request, res: Response): Promise<Response> => {
    const {
      userId,
      clientId,
      mqttUsername,
    }: IAddDeviceSchemaDTO = req.body;

    if (!isValidObjectId(userId))
      throw new BadRequestException("Invalid userId");

    const user = await userModel.findById(userId);
    if (!user) throw new NotFoundException("User not found");

    // كل يوزر له ساعة واحدة بس
    const userDevice = await deviceModel.findOne({ ownerId: user._id });
    if (userDevice) throw new BadRequestException("User already has a device");

    // clientId لازم يكون unique (لو اتكرر EMQX هيفصل الساعة التانية)
    const clientIdTaken = await deviceModel.findOne({ clientId });
    if (clientIdTaken)
      throw new BadRequestException(
        "clientId is already used by another device",
      );

    // نفس الـ MQTT username ما ينفعش يتشارك بين ساعتين
    const usernameTaken = await deviceModel.findOne({ mqttUsername });
    if (usernameTaken)
      throw new BadRequestException(
        "mqttUsername is already used by another device",
      );

    const device = await deviceModel.create({
      ownerId: user._id,
      clientId,
      mqttUsername,
      status: DeviceStatusEnum.Active,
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

export default new DeviceService();
