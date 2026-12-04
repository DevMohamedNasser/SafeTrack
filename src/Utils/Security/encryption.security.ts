import crypto, { createDecipheriv } from "node:crypto";
import { env } from "../../Config/config.service";

const IV_LENGTH = 16;
const encryption_secret_key = env.ENC_KEY;

export const encrypt = (plainTxt: string): string => {
  const iv: Buffer = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(
    "aes-256-cbc",
    encryption_secret_key,
    iv,
  );

  let encryptedData = cipher.update(plainTxt, "utf-8", "hex");
  encryptedData += cipher.final("hex");

  return `${iv.toString("hex")}:${encryptedData}`;
};

export const decrypt = (cipherTxt: string): string => {
  const [ivHex, encryptedTxt] = cipherTxt.split(":");
  if (!ivHex || !encryptedTxt) throw new Error("Invalid cipher format!!!");

  const binaryLikeIv: Buffer = Buffer.from(ivHex, "hex");
  const decipher = createDecipheriv(
    "aes-256-cbc",
    encryption_secret_key,
    binaryLikeIv,
  );

  let decipherData: string = decipher.update(encryptedTxt, "hex", "utf-8");
  decipherData += decipher.final("utf-8");

  return decipherData;
};
