import { Request, Response } from "express";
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
      mqttPassword,
    }: IAddDeviceSchemaDTO = req.body;

    const user = await userModel.findById(userId);
    if (!user) throw new NotFoundException("User not found");

    const existingDevice = await deviceModel.findOne({ ownerId: user._id });
    if (existingDevice)
      throw new BadRequestException("User already has a device");

    const device = await deviceModel.create({
      ownerId: user._id,
      clientId,
      mqttUsername,
      mqttPassword,
      status: DeviceStatusEnum.Active,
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

export default new DeviceService();
