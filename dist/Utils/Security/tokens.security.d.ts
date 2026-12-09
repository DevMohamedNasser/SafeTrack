import { JwtPayload, Secret, SignOptions } from "jsonwebtoken";
import { RoleEnum } from "../enums/user.enum";
import { HUserDocument } from "../../DB/Models/user.model";
export declare const generateToken: ({ payload, secret, options, }: {
    payload: object;
    secret: Secret;
    options: SignOptions;
}) => string;
export interface ITokenPayload extends JwtPayload {
    id: string;
}
export declare const verifyToken: ({ token, secret, }: {
    token: string;
    secret: Secret;
}) => ITokenPayload;
interface ILoginCredentials {
    accessToken: string | undefined;
    refreshToken: string | undefined;
}
export interface ISignature extends ILoginCredentials {
    accessExpiresIn?: number;
    refreshExpiresIn?: number;
}
export declare const getSignature: ({ signatureLevel, }: {
    signatureLevel: RoleEnum;
}) => ISignature;
export declare const getNewLoginCredentials: (user: HUserDocument) => ILoginCredentials;
export {};
//# sourceMappingURL=tokens.security.d.ts.map