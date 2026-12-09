"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const user_model_1 = require("../../DB/Models/user.model");
const error_response_1 = require("../../Utils/response/error.response");
const generateOTP_1 = __importDefault(require("../../Utils/email/generateOTP"));
const hash_security_1 = require("../../Utils/Security/hash.security");
const email_event_1 = require("../../Utils/events/email.event");
const tokens_security_1 = require("../../Utils/Security/tokens.security");
const google_auth_library_1 = require("google-auth-library");
const config_service_1 = require("../../Config/config.service");
const user_enum_1 = require("../../Utils/enums/user.enum");
class AuthService {
    constructor() { }
    signup = async (req, res) => {
        const { email, password, username, phone, gender, address } = req.body;
        const isExist = await user_model_1.userModel.findOne({ email }).select("email");
        if (isExist)
            throw new error_response_1.ConflictException("User already exists");
        const otp = (0, generateOTP_1.default)();
        const user = await user_model_1.userModel.create([
            {
                email,
                password,
                username,
                ...(phone && { phone }),
                ...(gender && { gender }),
                ...(address && { address }),
                confirmEmailOTP: await (0, hash_security_1.generateHash)(otp),
                confirmEmailOTPExp: new Date(Date.now() + 5 * 1000 * 60),
            },
        ], { validateBeforeSave: true });
        email_event_1.emailEvent.emit("confirmEmail", { to: email, username, otp });
        return res.status(201).json({ message: "done", user });
    };
    resendOTP = async (req, res) => {
        const { email } = req.body;
        const user = await user_model_1.userModel.findOne({ email });
        if (!user)
            throw new error_response_1.NotFoundException("User not found");
        if (user.confirmedAt)
            throw new error_response_1.BadRequestException("Account Already Confirmed");
        if (Date.now() < user.confirmEmailOTPExp.getTime() - 2 * 1000 * 60)
            throw new error_response_1.BadRequestException("Can't resend OTP after 3min of creation.");
        const otp = (0, generateOTP_1.default)();
        user.confirmEmailOTP = await (0, hash_security_1.generateHash)(otp);
        user.confirmEmailOTPExp = new Date(Date.now() + 5 * 1000 * 60);
        await user.save();
        email_event_1.emailEvent.emit("confirmEmail", {
            to: email,
            otp,
            username: user.username,
        });
        return res.status(200).json({ message: "Check ur inbox" });
    };
    confirmEmail = async (req, res) => {
        const { email, otp } = req.body;
        const user = await user_model_1.userModel.findOne({ email });
        if (!user)
            throw new error_response_1.NotFoundException("User not found");
        if (!user.confirmEmailOTP)
            throw new error_response_1.BadRequestException("Account already verified | Something went wrong");
        if (user.confirmedAt)
            throw new error_response_1.BadRequestException("Account already confirmed");
        if (new Date() > user.confirmEmailOTPExp)
            throw new error_response_1.BadRequestException("OTP has been expired");
        if (!(await (0, hash_security_1.compareHash)(otp, user.confirmEmailOTP)))
            throw new error_response_1.BadRequestException("Invalid OTP");
        await user_model_1.userModel.updateOne({ _id: user._id }, {
            $unset: { confirmEmailOTP: true, confirmEmailOTPExp: true },
            confirmedAt: new Date(),
            $inc: { __v: 1 },
        });
        return res.status(200).json({ message: "Email confirmed successfully" });
    };
    login = async (req, res) => {
        const { email, password } = req.body;
        const user = await user_model_1.userModel.findOne({ email });
        if (!user)
            throw new error_response_1.NotFoundException("User not found");
        if (!user.confirmedAt)
            throw new error_response_1.BadRequestException("Confirm account, plz");
        if (!(await (0, hash_security_1.compareHash)(password, user.password)))
            throw new error_response_1.UnauthorizedException("Incorrect email or password");
        const tokens = (0, tokens_security_1.getNewLoginCredentials)(user);
        return res
            .status(200)
            .json({ message: "Logged in successfully", data: { tokens } });
    };
    forgetPassword = async (req, res) => {
        const { email } = req.body;
        const user = await user_model_1.userModel.findOne({
            email,
            confirmedAt: { $exists: true },
        });
        if (!user)
            throw new error_response_1.NotFoundException("User not found | email not confirmed yet");
        if (user.forgetPasswordOTpExp &&
            Date.now() < user.forgetPasswordOTpExp.getTime() - 2 * 1000 * 60)
            throw new error_response_1.BadRequestException("Can't resend OTP after 3min of creation");
        const otp = (0, generateOTP_1.default)();
        user.forgetPasswordOTP = await (0, hash_security_1.generateHash)(otp);
        user.forgetPasswordOTpExp = new Date(Date.now() + 5 * 1000 * 60);
        await user.save();
        email_event_1.emailEvent.emit("forgetPassword", {
            otp,
            username: user.username,
            to: email,
        });
        return res.status(200).json({ message: "Check Inbox" });
    };
    resetPassword = async (req, res) => {
        const { email, otp, password } = req.body;
        const user = await user_model_1.userModel.findOne({ email });
        if (!user)
            throw new error_response_1.NotFoundException("User not found");
        if (new Date() > user.forgetPasswordOTpExp || !user.forgetPasswordOTP)
            throw new error_response_1.BadRequestException("OTP has been expired");
        if (!(await (0, hash_security_1.compareHash)(otp, user.forgetPasswordOTP)))
            throw new error_response_1.UnauthorizedException("Invalid OTP");
        await user_model_1.userModel.updateOne({ _id: user._id }, {
            $unset: { forgetPasswordOTP: true, forgetPasswordOTpExp: true },
            $set: { password: await (0, hash_security_1.generateHash)(password) },
            $inc: { __v: 1 },
        });
        return res.status(200).json({ message: "done" });
    };
    refreshToken = async (req, res) => {
        const tokens = (0, tokens_security_1.getNewLoginCredentials)(req.user);
        return res.status(200).json({ message: "done", data: { tokens } });
    };
    verifyGoogleAcc = async (idToken) => {
        const client = new google_auth_library_1.OAuth2Client();
        const ticket = await client.verifyIdToken({
            idToken,
            audience: config_service_1.env.CLIENT_ID,
        });
        const payload = ticket.getPayload();
        if (!payload)
            throw new error_response_1.BadRequestException("Payload isn't defined, plz try later");
        return payload;
    };
    googleLogin = async (req, res) => {
        const { idToken } = req.body;
        const { email, email_verified, name: username,
        // picture,
         } = await this.verifyGoogleAcc(idToken);
        if (!email || !email_verified || !username)
            throw new error_response_1.BadRequestException("email not verified");
        let user = await user_model_1.userModel.findOne({ email });
        if (!user) {
            user = await user_model_1.userModel.create({
                confirmedAt: new Date(),
                email,
                username,
                provider: user_enum_1.ProviderEnum.Google,
            });
        }
        const tokens = (0, tokens_security_1.getNewLoginCredentials)(user);
        return res
            .status(201)
            .json({ message: "Signup & Login Successfully", data: { tokens } });
    };
}
exports.default = new AuthService();
