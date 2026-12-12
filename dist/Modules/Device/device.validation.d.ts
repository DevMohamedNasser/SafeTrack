import * as z from "zod";
export declare const addDeviceSchema: {
    body: z.ZodObject<{
        userId: z.ZodString;
        clientId: z.ZodString;
        mqttUsername: z.ZodString;
        mqttPassword: z.ZodString;
    }, z.core.$strip>;
};
//# sourceMappingURL=device.validation.d.ts.map