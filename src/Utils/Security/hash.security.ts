import bcrypt from "bcrypt";
import { env } from "../../Config/config.service";

export const generateHash = async (
  data: string,
  salt: number = env.SALT,
): Promise<string> => {
  return await bcrypt.hash(data, salt);
};

export const compareHash = async (
  plainTxt: string,
  cipherTxt: string,
): Promise<boolean> => {
  return await bcrypt.compare(plainTxt, cipherTxt);
};
