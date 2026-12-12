import * as z from "zod";

export const addDeviceSchema = {
  body: z.object({
    userId: z.string().regex(/^\w{24}$/, "Invalid user ID"),
    clientId: z.string().min(1),
    mqttUsername: z.string().min(1),
    mqttPassword: z.string().min(1),
  }),
};
