import { Request, Response } from "express";
import { BadRequestException } from "../../Utils/response/error.response";
import { compareHash } from "../../Utils/Security/hash.security";
import { IChangePasswordDTO } from "./user.dto";

class UserService {
  constructor() {}

  changePassword = async (req: Request, res: Response): Promise<Response> => {
    const { oldPassword, newPassword }: IChangePasswordDTO = req.body;

    const user = req.user!;

    if (!(await compareHash(oldPassword, user.password)))
      throw new BadRequestException("Incorrect Password");

    // Already hashed pre save in user.model.ts
    // user.password = await generateHash(newPassword);
    user.password = newPassword;
    user.$inc("__v", 1);
    await user.save();

    return res.status(200).json({ message: "done" });
  };
}

export default new UserService();
