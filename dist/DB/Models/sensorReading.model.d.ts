import { HydratedDocument, Model, Types } from "mongoose";
export interface ISensorReading {
    deviceId: Types.ObjectId;
    ownerId: Types.ObjectId;
    ax?: number;
    ay?: number;
    az?: number;
    accMag?: number;
    gx?: number;
    gy?: number;
    gz?: number;
    temperature?: number;
    heartRate?: number;
    spo2?: number;
    ir?: number;
    pi?: number;
    fingerOn?: boolean;
    mpuOk?: boolean;
    maxOk?: boolean;
    rssi?: number;
    uptime?: number;
    createdAt: Date;
    updatedAt?: Date;
}
export declare const sensorReadingModel: Model<ISensorReading>;
export type HSensorReadingDocument = HydratedDocument<ISensorReading>;
export declare const userModel: Model<ISensorReading>;
export type HUserDocument = HydratedDocument<ISensorReading>;
//# sourceMappingURL=sensorReading.model.d.ts.map