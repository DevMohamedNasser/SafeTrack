import { NextFunction, Request, Response } from "express";
import { HUserDocument, userModel } from "../DB/Models/user.model";
import {
  getSignature,
  ITokenPayload,
  verifyToken,
} from "../Utils/Security/tokens.security";
import {
  BadRequestException,
  ForbiddenException,
  InternalServerException,
  NotFoundException,
} from "../Utils/response/error.response";
import { RoleEnum } from "../Utils/enums/user.enum";

export enum TokenTypeEnum {
  access,
  refresh,
}

export const decodedToken = async ({
  authorization,
  tokenType,
}: {
  authorization: string | undefined;
  tokenType: TokenTypeEnum;
}): Promise<{ user: HUserDocument; decoded: ITokenPayload }> => {
  const [Bearer, token] = authorization?.split(" ") || [];
  if (!Bearer || !token)
    throw new BadRequestException(
      "Invalid authentication format in headers!!!",
    );

  const signature = getSignature({
    signatureLevel: Bearer.toUpperCase() === RoleEnum.Admin ? RoleEnum.Admin : RoleEnum.User,
  });
  if (!signature.accessToken || !signature.refreshToken)
    throw new InternalServerException(
      "Invalid env variables check file. (Backend Error)",
    );

  const decoded = verifyToken({
    token,
    secret:
      tokenType === TokenTypeEnum.access
        ? signature.accessToken
        : signature.refreshToken,
  });

  const user = await userModel.findById(decoded.id);
  if (!user) throw new NotFoundException("User not found");

  return { decoded, user };
};

export const authentication = ({ tokenType }: { tokenType: TokenTypeEnum }) => {
  return async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    const { decoded, user } =
      (await decodedToken({
        authorization: req.headers.authorization,
        tokenType: tokenType,
      })) || {};

    req.user = user;
    req.decoded = decoded;

    return next();
  };
};

export const authorization = ({ accessRoles }: { accessRoles: RoleEnum[] }) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user)
      throw new ForbiddenException("Unauthorized access, plz login");

    if (!accessRoles.includes(req.user.role))
      throw new ForbiddenException("Unauthorized Access");

    return next();
  };
};
