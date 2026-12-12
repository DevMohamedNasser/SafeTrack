import mongoose, {
  HydratedDocument,
  Model,
  Schema,
  Types,
  model,
  models,
} from "mongoose";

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

const sensorReadingSchema = new Schema<ISensorReading>(
  {
    deviceId: {
      type: Schema.Types.ObjectId,
      ref: "Device",
      required: true,
    },
    ownerId: {
      type: Schema.Types.ObjectId,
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
  },
  {
    timestamps: true,
    collection: "sensor_readings",
  },
);

// sensorReadingSchema.index({ deviceId: 1, createdAt: -1 });
// sensorReadingSchema.index({ ownerId: 1, createdAt: -1 });

export const sensorReadingModel: Model<ISensorReading> =
  (models.SensorReading as Model<ISensorReading>) ||
  model<ISensorReading>("SensorReading", sensorReadingSchema);

export type HSensorReadingDocument = HydratedDocument<ISensorReading>;

export const userModel: Model<ISensorReading> =
  mongoose.models.User ||
  mongoose.model<ISensorReading>("User", sensorReadingSchema);
export type HUserDocument = HydratedDocument<ISensorReading>;
