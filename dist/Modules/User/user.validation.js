"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.changePasswordSchema = void 0;
const zod_1 = __importDefault(require("zod"));
exports.changePasswordSchema = {
    body: zod_1.default
        .object({
        oldPassword: zod_1.default
            .string()
            .min(6, { error: "password must be at least 6 chars long" }),
        newPassword: zod_1.default
            .string()
            .min(6, { error: "password must be at least 6 chars long" }),
        confirmPassword: zod_1.default
            .string()
            .min(6, { error: "password must be at least 6 chars long" }),
    })
        .superRefine((data, ctx) => {
        if (data.newPassword !== data.confirmPassword)
            ctx.addIssue({
                code: "custom",
                input: "confirmPassword",
                message: "password mismatch",
            });
    }),
};
