import { Request, Response } from "express";
import {
  IConfirmEmailDTO,
  IForgetPasswordDTO,
  IGoogleOAuthDTO,
  ILoginDTO,
  IResendOTPDTO,
  IResetPasswordDTO,
  ISignupDTO,
} from "./auth.dto";
import { userModel } from "../../DB/Models/user.model";
import {
  BadRequestException,
  ConflictException,
  NotFoundException,
  UnauthorizedException,
} from "../../Utils/response/error.response";
import generateOTP from "../../Utils/email/generateOTP";
import { compareHash, generateHash } from "../../Utils/Security/hash.security";
import { emailEvent } from "../../Utils/events/email.event";
import { getNewLoginCredentials } from "../../Utils/Security/tokens.security";
import { OAuth2Client } from "google-auth-library";
import { env } from "../../Config/config.service";
import { ProviderEnum } from "../../Utils/enums/user.enum";

class AuthService {
  constructor() {}

  signup = async (req: Request, res: Response): Promise<Response> => {
    const { email, password, username, phone, gender, address }: ISignupDTO =
      req.body;

    const isExist = await userModel.findOne({ email }).select("email");
    if (isExist) throw new ConflictException("User already exists");

    const otp = generateOTP();

    const user = await userModel.create(
      [
        {
          email,
          password,
          username,
          ...(phone && { phone }),
          ...(gender && { gender }),
          ...(address && { address }),
          confirmEmailOTP: await generateHash(otp),
          confirmEmailOTPExp: new Date(Date.now() + 5 * 1000 * 60),
        },
      ],
      { validateBeforeSave: true },
    );

    emailEvent.emit("confirmEmail", { to: email, username, otp });

    return res.status(201).json({ message: "done", user });
  };

  resendOTP = async (req: Request, res: Response): Promise<Response> => {
    const { email }: IResendOTPDTO = req.body;

    const user = await userModel.findOne({ email });

    if (!user) throw new NotFoundException("User not found");

    if (user.confirmedAt)
      throw new BadRequestException("Account Already Confirmed");

    if (Date.now() < user.confirmEmailOTPExp.getTime() - 2 * 1000 * 60)
      throw new BadRequestException("Can't resend OTP after 3min of creation.");

    const otp = generateOTP();
    user.confirmEmailOTP = await generateHash(otp);
    user.confirmEmailOTPExp = new Date(Date.now() + 5 * 1000 * 60);
    await user.save();

    emailEvent.emit("confirmEmail", {
      to: email,
      otp,
      username: user.username,
    });

    return res.status(200).json({ message: "Check ur inbox" });
  };

  confirmEmail = async (req: Request, res: Response): Promise<Response> => {
    const { email, otp }: IConfirmEmailDTO = req.body;

    const user = await userModel.findOne({ email });
    if (!user) throw new NotFoundException("User not found");

    if (!user.confirmEmailOTP)
      throw new BadRequestException(
        "Account already verified | Something went wrong",
      );

    if (user.confirmedAt)
      throw new BadRequestException("Account already confirmed");

    if (new Date() > user.confirmEmailOTPExp)
      throw new BadRequestException("OTP has been expired");

    if (!(await compareHash(otp, user.confirmEmailOTP)))
      throw new BadRequestException("Invalid OTP");

    await userModel.updateOne(
      { _id: user._id },
      {
        $unset: { confirmEmailOTP: true, confirmEmailOTPExp: true },
        confirmedAt: new Date(),
        $inc: { __v: 1 },
      },
    );

    return res.status(200).json({ message: "Email confirmed successfully" });
  };

  login = async (req: Request, res: Response): Promise<Response> => {
    const { email, password }: ILoginDTO = req.body;

    const user = await userModel.findOne({ email });
    if (!user) throw new NotFoundException("User not found");

    if (!user.confirmedAt)
      throw new BadRequestException("Confirm account, plz");

    if (!(await compareHash(password, user.password)))
      throw new UnauthorizedException("Incorrect email or password");

    const tokens = getNewLoginCredentials(user);

    return res
      .status(200)
      .json({ message: "Logged in successfully", data: { tokens } });
  };

  forgetPassword = async (req: Request, res: Response): Promise<Response> => {
    const { email }: IForgetPasswordDTO = req.body;

    const user = await userModel.findOne({
      email,
      confirmedAt: { $exists: true },
    });
    if (!user)
      throw new NotFoundException("User not found | email not confirmed yet");

    if (
      user.forgetPasswordOTpExp &&
      Date.now() < user.forgetPasswordOTpExp.getTime() - 2 * 1000 * 60
    )
      throw new BadRequestException("Can't resend OTP after 3min of creation");

    const otp = generateOTP();
    user.forgetPasswordOTP = await generateHash(otp);
    user.forgetPasswordOTpExp = new Date(Date.now() + 5 * 1000 * 60);
    await user.save();

    emailEvent.emit("forgetPassword", {
      otp,
      username: user.username,
      to: email,
    });

    return res.status(200).json({ message: "Check Inbox" });
  };

  resetPassword = async (req: Request, res: Response): Promise<Response> => {
    const { email, otp, password }: IResetPasswordDTO = req.body;

    const user = await userModel.findOne({ email });
    if (!user) throw new NotFoundException("User not found");

    if (new Date() > user.forgetPasswordOTpExp || !user.forgetPasswordOTP)
      throw new BadRequestException("OTP has been expired");

    if (!(await compareHash(otp, user.forgetPasswordOTP)))
      throw new UnauthorizedException("Invalid OTP");

    await userModel.updateOne(
      { _id: user._id },
      {
        $unset: { forgetPasswordOTP: true, forgetPasswordOTpExp: true },
        $set: { password: await generateHash(password) },
        $inc: { __v: 1 },
      },
    );

    return res.status(200).json({ message: "done" });
  };

  refreshToken = async (req: Request, res: Response): Promise<Response> => {
    const tokens = getNewLoginCredentials(req.user!);

    return res.status(200).json({ message: "done", data: { tokens } });
  };

  verifyGoogleAcc = async (idToken: string) => {
    const client = new OAuth2Client();
    const ticket = await client.verifyIdToken({
      idToken,
      audience: env.CLIENT_ID,
    });
    const payload = ticket.getPayload();
    if (!payload)
      throw new BadRequestException("Payload isn't defined, plz try later");

    return payload;
  };

  googleLogin = async (req: Request, res: Response): Promise<Response> => {
    const { idToken }: IGoogleOAuthDTO = req.body;

    const {
      email,
      email_verified,
      name: username,
      // picture,
    } = await this.verifyGoogleAcc(idToken);
    if (!email || !email_verified || !username)
      throw new BadRequestException("email not verified");

    let user = await userModel.findOne({ email });

    if (!user) {
      user = await userModel.create({
        confirmedAt: new Date(),
        email,
        username,
        provider: ProviderEnum.Google,
      });
    }

    const tokens = getNewLoginCredentials(user);

    return res
      .status(201)
      .json({ message: "Signup & Login Successfully", data: { tokens } });
  };
}

export default new AuthService();
