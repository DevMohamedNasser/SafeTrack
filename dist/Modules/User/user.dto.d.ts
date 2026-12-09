import { z } from "zod";
import { changePasswordSchema } from "./user.validation";
export type IChangePasswordDTO = z.infer<typeof changePasswordSchema.body>;
//# sourceMappingURL=user.dto.d.ts.map