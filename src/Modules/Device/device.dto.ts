import { z } from "zod";
import { addDeviceSchema } from "./device.validation";

export type IAddDeviceSchemaDTO = z.infer<typeof addDeviceSchema.body>;
