import z from "zod";
export declare const changePasswordSchema: {
    body: z.ZodObject<{
        oldPassword: z.ZodString;
        newPassword: z.ZodString;
        confirmPassword: z.ZodString;
    }, z.core.$strip>;
};
//# sourceMappingURL=user.validation.d.ts.map