"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorization = exports.authentication = exports.decodedToken = exports.TokenTypeEnum = void 0;
const user_model_1 = require("../DB/Models/user.model");
const tokens_security_1 = require("../Utils/Security/tokens.security");
const error_response_1 = require("../Utils/response/error.response");
const user_enum_1 = require("../Utils/enums/user.enum");
var TokenTypeEnum;
(function (TokenTypeEnum) {
    TokenTypeEnum[TokenTypeEnum["access"] = 0] = "access";
    TokenTypeEnum[TokenTypeEnum["refresh"] = 1] = "refresh";
})(TokenTypeEnum || (exports.TokenTypeEnum = TokenTypeEnum = {}));
const decodedToken = async ({ authorization, tokenType, }) => {
    const [Bearer, token] = authorization?.split(" ") || [];
    if (!Bearer || !token)
        throw new error_response_1.BadRequestException("Invalid authentication format in headers!!!");
    const signature = (0, tokens_security_1.getSignature)({
        signatureLevel: Bearer.toUpperCase() === user_enum_1.RoleEnum.Admin ? user_enum_1.RoleEnum.Admin : user_enum_1.RoleEnum.User,
    });
    if (!signature.accessToken || !signature.refreshToken)
        throw new error_response_1.InternalServerException("Invalid env variables check file. (Backend Error)");
    const decoded = (0, tokens_security_1.verifyToken)({
        token,
        secret: tokenType === TokenTypeEnum.access
            ? signature.accessToken
            : signature.refreshToken,
    });
    const user = await user_model_1.userModel.findById(decoded.id);
    if (!user)
        throw new error_response_1.NotFoundException("User not found");
    return { decoded, user };
};
exports.decodedToken = decodedToken;
const authentication = ({ tokenType }) => {
    return async (req, res, next) => {
        const { decoded, user } = (await (0, exports.decodedToken)({
            authorization: req.headers.authorization,
            tokenType: tokenType,
        })) || {};
        req.user = user;
        req.decoded = decoded;
        return next();
    };
};
exports.authentication = authentication;
const authorization = ({ accessRoles }) => {
    return (req, res, next) => {
        if (!req.user)
            throw new error_response_1.ForbiddenException("Unauthorized access, plz login");
        if (!accessRoles.includes(req.user.role))
            throw new error_response_1.ForbiddenException("Unauthorized Access");
        return next();
    };
};
exports.authorization = authorization;
