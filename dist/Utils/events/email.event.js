"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.emailEvent = void 0;
const node_events_1 = require("node:events");
const verifyEmail_template_1 = __importDefault(require("../email/verifyEmail.template"));
const chalk_1 = __importDefault(require("chalk"));
const send_email_1 = __importDefault(require("../email/send.email"));
exports.emailEvent = new node_events_1.EventEmitter();
exports.emailEvent.on("confirmEmail", async ({ otp, username, ...mailOptions }) => {
    try {
        const subject = `Confirm Email`;
        await (0, send_email_1.default)({
            ...mailOptions,
            subject,
            html: (0, verifyEmail_template_1.default)(otp, username, subject),
        });
    }
    catch (error) {
        console.log(chalk_1.default.red("Failed to send email: ", error.message));
    }
});
exports.emailEvent.on("forgetPassword", async ({ otp, username, ...mailOptions }) => {
    try {
        const subject = `Reset Password OTP`;
        await (0, send_email_1.default)({
            ...mailOptions,
            subject,
            html: (0, verifyEmail_template_1.default)(otp, username, subject),
        });
    }
    catch (error) {
        console.log(chalk_1.default.red("Failed to send email: ", error.message));
    }
});
