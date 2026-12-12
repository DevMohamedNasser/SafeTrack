import { Router } from "express";
import { authentication, authorization, TokenTypeEnum } from "../../Middlewares/authentication.middleware";
import { RoleEnum } from "../../Utils/enums/user.enum";
import { validation } from "../../Middlewares/validation.middleware";
import * as deviceValidation from "./device.validation"
import deviceService from "./device.service";

const router = Router();
router.use(authentication({tokenType: TokenTypeEnum.access}));

router.post(
  "/",
  validation(deviceValidation.addDeviceSchema),
  authorization({ accessRoles: [RoleEnum.Admin] }),
  deviceService.addDevice,
);


export default router;