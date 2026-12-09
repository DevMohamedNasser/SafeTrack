import { NextFunction, Request, Response } from "express";
interface IError extends Error {
    message: string;
    statusCode: number;
    options: ErrorOptions;
}
export declare class ApplicationExceptions extends Error {
    statusCode: number;
    constructor(message: string, statusCode?: number, options?: ErrorOptions);
}
export declare class BadRequestException extends ApplicationExceptions {
    constructor(message: string, options?: ErrorOptions);
}
export declare class UnauthorizedException extends ApplicationExceptions {
    constructor(message: string, options?: ErrorOptions);
}
export declare class ForbiddenException extends ApplicationExceptions {
    constructor(message: string, options?: ErrorOptions);
}
export declare class NotFoundException extends ApplicationExceptions {
    constructor(message: string, options?: ErrorOptions);
}
export declare class ConflictException extends ApplicationExceptions {
    constructor(message: string, options?: ErrorOptions);
}
export declare class TooManyRequestsException extends ApplicationExceptions {
    constructor(message: string, options?: ErrorOptions);
}
export declare class InternalServerException extends ApplicationExceptions {
    constructor(message: string, options?: ErrorOptions);
}
export declare const globalErrorHandler: (err: IError, req: Request, res: Response, next: NextFunction) => void;
export {};
//# sourceMappingURL=error.response.d.ts.map