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
exports.userModel = exports.userSchema = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const user_enum_1 = require("../../Utils/enums/user.enum");
const encryption_security_1 = require("../../Utils/Security/encryption.security");
const hash_security_1 = require("../../Utils/Security/hash.security");
exports.userSchema = new mongoose_1.Schema({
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
        required: function () {
            return this.provider === user_enum_1.ProviderEnum.System;
        },
    },
    provider: {
        type: Number,
        enum: [user_enum_1.ProviderEnum.Google, user_enum_1.ProviderEnum.System],
        default: user_enum_1.ProviderEnum.System,
    },
    confirmEmailOTP: String,
    confirmEmailOTPExp: Date,
    confirmedAt: Date,
    forgetPasswordOTP: String,
    forgetPasswordOTpExp: Date,
    address: String,
    gender: {
        type: String,
        enum: Object.values(user_enum_1.GenderEnum),
    },
    role: {
        type: String,
        enum: Object.values(user_enum_1.RoleEnum),
        default: user_enum_1.RoleEnum.User,
    },
    phone: String,
}, {
    timestamps: true,
    toObject: { virtuals: true },
    toJSON: {
        virtuals: true,
        transform(doc, ret) {
            delete ret.password;
            delete ret.confirmEmailOTP;
            delete ret.forgetPasswordOTP;
            return ret;
        },
    },
});
exports.userSchema
    .virtual("username")
    .set(function (value) {
    const [firstName, ...rest] = value.trim().split(/\s+/);
    this.set({ firstName, lastName: rest.join(" ") });
})
    .get(function () {
    return `${this.firstName} ${this.lastName}`;
});
exports.userSchema.pre("save", async function () {
    if (this.phone)
        this.phone = (0, encryption_security_1.encrypt)(this.phone);
    if (this.provider === user_enum_1.ProviderEnum.System && this.isModified("password"))
        this.password = await (0, hash_security_1.generateHash)(this.password);
    this.wasNew = this.isNew;
});
exports.userModel = mongoose_1.default.models.User || mongoose_1.default.model("User", exports.userSchema);
