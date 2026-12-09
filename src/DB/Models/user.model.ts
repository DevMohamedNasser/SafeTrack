import mongoose, { HydratedDocument, Model, Schema, Types } from "mongoose";
import {
  GenderEnum,
  ProviderEnum,
  RoleEnum,
} from "../../Utils/enums/user.enum";
import { encrypt } from "../../Utils/Security/encryption.security";
import { generateHash } from "../../Utils/Security/hash.security";

export interface IUser {
  _id: Types.ObjectId;
  firstName: string;
  lastName: string;
  username?: string;

  email: string;
  password: string;
  confirmEmailOTP?: string;
  confirmEmailOTPExp: Date;
  confirmedAt: Date;
  forgetPasswordOTP?: string;
  forgetPasswordOTpExp: Date;

  gender?: GenderEnum;
  role: RoleEnum;
  phone?: string;
  address?: string;
  provider: ProviderEnum;

  createdAt: Date;
  updatedAt?: Date;
}

export const userSchema = new Schema<IUser>(
  {
    firstName: {
      type: String,
      minLength: [2, "firstName must be at least 2 chars long"],
      maxLength: [25, "firstName must be at most 25 chars long"],
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      minLength: [2, "lastName must be at least 2 chars long"],
      maxLength: [25, "lastName must be at most 25 chars long"],
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: function (this) {
        return this.provider === ProviderEnum.System;
      },
    },
    provider: {
      type: Number,
      enum: [ProviderEnum.Google, ProviderEnum.System],
      default: ProviderEnum.System,
    },
    confirmEmailOTP: String,
    confirmEmailOTPExp: Date,
    confirmedAt: Date,
    forgetPasswordOTP: String,
    forgetPasswordOTpExp: Date,
    address: String,
    gender: {
      type: String,
      enum: Object.values(GenderEnum),
    },
    role: {
      type: String,
      enum: Object.values(RoleEnum),
      default: RoleEnum.User,
    },
    phone: String,
  },
  {
    timestamps: true,
    toObject: { virtuals: true },
    toJSON: {
      virtuals: true,
      transform(doc, ret: Record<string, unknown>) {
        delete ret.password;
        delete ret.confirmEmailOTP;
        delete ret.forgetPasswordOTP;
        return ret;
      },
    },
  },
);

userSchema
  .virtual("username")
  .set(function (value: string) {
    const [firstName, ...rest] = value.trim().split(/\s+/);
    this.set({ firstName, lastName: rest.join(" ") });
  })
  .get(function (this: IUser) {
    return `${this.firstName} ${this.lastName}`;
  });

userSchema.pre(
  "save",
  async function (this: HUserDocument & { wasNew: boolean }) {
    if (this.phone) this.phone = encrypt(this.phone);
    if (this.provider === ProviderEnum.System && this.isModified("password"))
      this.password = await generateHash(this.password);

    this.wasNew = this.isNew;
  },
);

export const userModel: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>("User", userSchema);
export type HUserDocument = HydratedDocument<IUser>;
