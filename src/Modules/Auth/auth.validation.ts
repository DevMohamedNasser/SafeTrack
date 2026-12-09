import { z } from "zod";
import { GenderEnum } from "../../Utils/enums/user.enum";

export const loginSchema = {
  body: z.object({
    email: z.email(),
    password: z
      .string({ error: "password is required" })
      .min(6, { error: "password must be at least 6 chars long" }),
  }),
};

export const signupSchema = {
  body: loginSchema.body
    .extend({
      username: z
        .string({ error: "username is required" })
        .min(2, { error: "username must be at least 2 chars long" })
        .max(50, { error: "username must be at most 50 chars long" }),
      confirmPassword: z
        .string({ error: "password is required" })
        .min(6, { error: "password must be at least 6 chars long" }),
      gender: z.enum(GenderEnum),
      phone: z
        .string()
        .regex(/^(?:0|\+20|020)1[0125][\d]{8}$/, {
          error: "Invalid Egy phone number",
        })
        .optional(),
      address: z.string().optional(),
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

export const resendOTPSchema = {
  body: z.object({
    email: z.email(),
  }),
};

export const confirmEmailSchema = {
  body: z.object({
    email: z.email(),
    otp: z
      .string({ error: "OTP is required" })
      .regex(/^\d{6}$/, { error: "Invalid OTP length" }),
  }),
};

export const forgetPasswordSchema = {
  body: z.object({
    email: z.email(),
  }),
};

export const resetPasswordSchema = {
  body: z
    .object({
      email: z.email(),
      otp: z.string().regex(/^\d{6}$/, { error: "Invalid OTP length" }),
      password: z
        .string()
        .min(6, { error: "password must be at least 6 chars long" }),
      confirmPassword: z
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

export const googleOAuthSchema = {
  body: z.object({
    idToken: z.string({ error: "idToken is required" }),
  }),
};
