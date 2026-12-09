import { NextFunction, Request, Response } from "express";
import { ZodType } from "zod";
type keyReqType = keyof Request;
type SchemaType = Partial<Record<keyReqType, ZodType>>;
export declare const validation: (schema: SchemaType) => (req: Request, res: Response, next: NextFunction) => void;
export {};
//# sourceMappingURL=validation.middleware.d.ts.map