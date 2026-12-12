import mongoose, { HydratedDocument, Model, Schema, Types } from "mongoose";
import { DeviceStatusEnum } from "../../Utils/enums/device.enum";
export interface IDevice {
    _id: Types.ObjectId;
    ownerId: Types.ObjectId;
    clientId: string;
    mqttUsername: string;
    mqttPassword: string;
    status: DeviceStatusEnum;
    lastSeen?: Date;
    firmwareVersion?: string;
    invitedUsers: Types.ObjectId[];
    caregivers: Types.ObjectId[];
    createdAt: Date;
    updatedAt?: Date;
}
export declare const deviceSchema: Schema<IDevice, Model<IDevice, any, any, any, any, any, IDevice & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, IDevice, mongoose.Document<unknown, {}, IDevice, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<IDevice & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, {
    _id?: mongoose.SchemaDefinitionProperty<Types.ObjectId, IDevice, mongoose.Document<unknown, {}, IDevice, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IDevice & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    ownerId?: mongoose.SchemaDefinitionProperty<Types.ObjectId, IDevice, mongoose.Document<unknown, {}, IDevice, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IDevice & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    clientId?: mongoose.SchemaDefinitionProperty<string, IDevice, mongoose.Document<unknown, {}, IDevice, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IDevice & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    mqttUsername?: mongoose.SchemaDefinitionProperty<string, IDevice, mongoose.Document<unknown, {}, IDevice, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IDevice & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    mqttPassword?: mongoose.SchemaDefinitionProperty<string, IDevice, mongoose.Document<unknown, {}, IDevice, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IDevice & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    status?: mongoose.SchemaDefinitionProperty<DeviceStatusEnum, IDevice, mongoose.Document<unknown, {}, IDevice, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IDevice & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    lastSeen?: mongoose.SchemaDefinitionProperty<Date | undefined, IDevice, mongoose.Document<unknown, {}, IDevice, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IDevice & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    firmwareVersion?: mongoose.SchemaDefinitionProperty<string | undefined, IDevice, mongoose.Document<unknown, {}, IDevice, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IDevice & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    invitedUsers?: mongoose.SchemaDefinitionProperty<Types.ObjectId[], IDevice, mongoose.Document<unknown, {}, IDevice, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IDevice & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    caregivers?: mongoose.SchemaDefinitionProperty<Types.ObjectId[], IDevice, mongoose.Document<unknown, {}, IDevice, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IDevice & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    createdAt?: mongoose.SchemaDefinitionProperty<Date, IDevice, mongoose.Document<unknown, {}, IDevice, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IDevice & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    updatedAt?: mongoose.SchemaDefinitionProperty<Date | undefined, IDevice, mongoose.Document<unknown, {}, IDevice, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IDevice & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
}, IDevice>;
export declare const deviceModel: Model<IDevice>;
export type HDeviceDocument = HydratedDocument<IDevice>;
//# sourceMappingURL=device.model.d.ts.map