import mongoose, { HydratedDocument, Model, Schema, Types } from "mongoose";
import { DeviceStatusEnum } from "../../Utils/enums/device.enum";
import { encrypt } from "../../Utils/Security/encryption.security";

export interface IDevice {
  _id: Types.ObjectId;

  ownerId: Types.ObjectId;

  //   MQTT connection info
  clientId: string;
  mqttUsername: string;
  mqttPassword: string;

  // device configuration
  status: DeviceStatusEnum;

  // Device monitoring
  lastSeen?: Date;
  firmwareVersion?: string;

  invitedUsers: Types.ObjectId[];
  caregivers: Types.ObjectId[];

  createdAt: Date;
  updatedAt?: Date;
}

export const deviceSchema = new Schema<IDevice>(
  {
    ownerId: {
      type: Types.ObjectId,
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
      enum: Object.values(DeviceStatusEnum),
      default: DeviceStatusEnum.Active,
    },
    invitedUsers: [
      {
        type: Types.ObjectId,
        ref: "User",
        default: [],
      },
    ],
    caregivers: [
      {
        type: Types.ObjectId,
        ref: "User",
        default: [],
      },
    ],
    lastSeen: Date,
    firmwareVersion: String,
  },
  {
    timestamps: true,
    toJSON: {
      transform(doc, ret: Record<string, unknown>) {
        delete ret.mqttPassword;
        return ret;
      },
    },
  },
);

deviceSchema.index({ caregivers: 1 });

deviceSchema.pre(
  "save",
  async function (this: HDeviceDocument & { wasNew: boolean }) {
    if (this.isModified("mqttPassword"))
      this.mqttPassword = encrypt(this.mqttPassword);
    this.wasNew = this.isNew;
  },
);

export const deviceModel: Model<IDevice> =
  mongoose.models.Device || mongoose.model<IDevice>("Device", deviceSchema);
export type HDeviceDocument = HydratedDocument<IDevice>;
