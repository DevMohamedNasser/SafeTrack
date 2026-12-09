import z from "zod";

export const changePasswordSchema = {
  body: z
    .object({
      oldPassword: z
        .string()
        .min(6, { error: "password must be at least 6 chars long" }),
      newPassword: z
        .string()
        .min(6, { error: "password must be at least 6 chars long" }),
      confirmPassword: z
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
