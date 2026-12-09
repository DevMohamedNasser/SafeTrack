import nodemailer from "nodemailer";
import Mail from "nodemailer/lib/mailer";
import { env } from "../../Config/config.service";
import { BadRequestException } from "../response/error.response";

const sendEmail = async (data: Mail.Options): Promise<void> => {
  if (!data.html && !data.attachments?.length && !data.text)
    throw new BadRequestException("Missing Email Content");

  const transporter = nodemailer.createTransport({
    service: "Gmail",
    auth: {
      user: env.EMAIL_USERNAME,
      pass: env.EMAIL_PASSWORD,
    },
  });

  await transporter.sendMail({
    ...data,
    subject: `"${env.APP_NAME} App" <${env.EMAIL_USERNAME}>`,
  });
};

export default sendEmail;
