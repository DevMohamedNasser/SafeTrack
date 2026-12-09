import { EventEmitter } from "node:events";
import Mail from "nodemailer/lib/mailer";
import template from "../email/verifyEmail.template";
import chalk from "chalk";
import sendEmail from "../email/send.email";

export const emailEvent = new EventEmitter();

interface IEmail {
  to: Mail.Options["to"];
  otp: string;
  username: string;
}

emailEvent.on(
  "confirmEmail",
  async ({ otp, username, ...mailOptions }: IEmail) => {
    try {
      const subject = `Confirm Email`;

      await sendEmail({
        ...mailOptions,
        subject,
        html: template(otp, username, subject),
      });
    } catch (error) {
      console.log(
        chalk.red("Failed to send email: ", (error as Error).message),
      );
    }
  },
);

emailEvent.on(
  "forgetPassword",
  async ({ otp, username, ...mailOptions }: IEmail) => {
    try {
      const subject = `Reset Password OTP`;

      await sendEmail({
        ...mailOptions,
        subject,
        html: template(otp, username, subject),
      });
    } catch (error) {
      console.log(
        chalk.red("Failed to send email: ", (error as Error).message),
      );
    }
  },
);
