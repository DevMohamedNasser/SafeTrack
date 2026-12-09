import { Request, Response } from "express";
declare class AuthService {
    constructor();
    signup: (req: Request, res: Response) => Promise<Response>;
    resendOTP: (req: Request, res: Response) => Promise<Response>;
    confirmEmail: (req: Request, res: Response) => Promise<Response>;
    login: (req: Request, res: Response) => Promise<Response>;
    forgetPassword: (req: Request, res: Response) => Promise<Response>;
    resetPassword: (req: Request, res: Response) => Promise<Response>;
    refreshToken: (req: Request, res: Response) => Promise<Response>;
    verifyGoogleAcc: (idToken: string) => Promise<import("google-auth-library").TokenPayload>;
    googleLogin: (req: Request, res: Response) => Promise<Response>;
}
declare const _default: AuthService;
export default _default;
//# sourceMappingURL=auth.service.d.ts.map