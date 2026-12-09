import { Router } from "express";
import authService from "./auth.service";
import { validation } from "../../Middlewares/validation.middleware";
import * as authValidation from "./auth.validation";
import {
  authentication,
  TokenTypeEnum,
} from "../../Middlewares/authentication.middleware";

const router = Router();

router.post(
  "/signup",
  validation(authValidation.signupSchema),
  authService.signup,
);

router.patch(
  "/resend-otp",
  validation(authValidation.resendOTPSchema),
  authService.resendOTP,
);

router.patch(
  "/confirm-email",
  validation(authValidation.confirmEmailSchema),
  authService.confirmEmail,
);

router.post(
  "/login",
  validation(authValidation.loginSchema),
  authService.login,
);

router.patch(
  "/forget-password",
  validation(authValidation.forgetPasswordSchema),
  authService.forgetPassword,
);

router.patch(
  "/reset-password",
  validation(authValidation.resetPasswordSchema),
  authService.resetPassword,
);

router.post(
  "/refresh-token",
  authentication({ tokenType: TokenTypeEnum.refresh }),
  authService.refreshToken,
);

router.post(
  "/social-login",
  validation(authValidation.googleOAuthSchema),
  authService.googleLogin,
);

export default router;
