import { Router } from "express";
import {
  authentication,
  TokenTypeEnum,
} from "../../Middlewares/authentication.middleware";
import { validation } from "../../Middlewares/validation.middleware";
import * as userValidation from "./user.validation";
import userService from "./user.service";

const router = Router();
router.use(authentication({ tokenType: TokenTypeEnum.access }));

router.patch(
  "/change-password",
  validation(userValidation.changePasswordSchema),
  userService.changePassword,
);

export default router;
