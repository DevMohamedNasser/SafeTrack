import { NextFunction, Request, Response } from "express";
import { HUserDocument } from "../DB/Models/user.model";
import { ITokenPayload } from "../Utils/Security/tokens.security";
import { RoleEnum } from "../Utils/enums/user.enum";
export declare enum TokenTypeEnum {
    access = 0,
    refresh = 1
}
export declare const decodedToken: ({ authorization, tokenType, }: {
    authorization: string | undefined;
    tokenType: TokenTypeEnum;
}) => Promise<{
    user: HUserDocument;
    decoded: ITokenPayload;
}>;
export declare const authentication: ({ tokenType }: {
    tokenType: TokenTypeEnum;
}) => (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const authorization: ({ accessRoles }: {
    accessRoles: RoleEnum[];
}) => (req: Request, res: Response, next: NextFunction) => void;
//# sourceMappingURL=authentication.middleware.d.ts.map