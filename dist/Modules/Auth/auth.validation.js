"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.googleOAuthSchema = exports.resetPasswordSchema = exports.forgetPasswordSchema = exports.confirmEmailSchema = exports.resendOTPSchema = exports.signupSchema = exports.loginSchema = void 0;
const zod_1 = require("zod");
const user_enum_1 = require("../../Utils/enums/user.enum");
exports.loginSchema = {
    body: zod_1.z.object({
        email: zod_1.z.email(),
        password: zod_1.z
            .string({ error: "password is required" })
            .min(6, { error: "password must be at least 6 chars long" }),
    }),
};
exports.signupSchema = {
    body: exports.loginSchema.body
        .extend({
        username: zod_1.z
            .string({ error: "username is required" })
            .min(2, { error: "username must be at least 2 chars long" })
            .max(50, { error: "username must be at most 50 chars long" }),
        confirmPassword: zod_1.z
            .string({ error: "password is required" })
            .min(6, { error: "password must be at least 6 chars long" }),
        gender: zod_1.z.enum(user_enum_1.GenderEnum),
        phone: zod_1.z
            .string()
            .regex(/^(?:0|\+20|020)1[0125][\d]{8}$/, {
            error: "Invalid Egy phone number",
        })
            .optional(),
        address: zod_1.z.string().optional(),
    })
        .superRefine((data, ctx) => {
        if (data.password !== data.confirmPassword) {
            ctx.addIssue({
                code: "custom",
                path: ["confirmPassword"],
                message: "password mismatch",
            });
        }
    }),
};
exports.resendOTPSchema = {
    body: zod_1.z.object({
        email: zod_1.z.email(),
    }),
};
exports.confirmEmailSchema = {
    body: zod_1.z.object({
        email: zod_1.z.email(),
        otp: zod_1.z
            .string({ error: "OTP is required" })
            .regex(/^\d{6}$/, { error: "Invalid OTP length" }),
    }),
};
exports.forgetPasswordSchema = {
    body: zod_1.z.object({
        email: zod_1.z.email(),
    }),
};
exports.resetPasswordSchema = {
    body: zod_1.z
        .object({
        email: zod_1.z.email(),
        otp: zod_1.z.string().regex(/^\d{6}$/, { error: "Invalid OTP length" }),
        password: zod_1.z
            .string()
            .min(6, { error: "password must be at least 6 chars long" }),
        confirmPassword: zod_1.z
            .string()
            .min(6, { error: "password must be at least 6 chars long" }),
    })
        .superRefine((data, ctx) => {
        if (data.password !== data.confirmPassword)
            ctx.addIssue({
                code: "custom",
                message: "password mismatch",
                path: ["confirmPassword"],
            });
    }),
};
exports.googleOAuthSchema = {
    body: zod_1.z.object({
        idToken: zod_1.z.string({ error: "idToken is required" }),
    }),
};
