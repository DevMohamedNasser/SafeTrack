"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const error_response_1 = require("../../Utils/response/error.response");
const hash_security_1 = require("../../Utils/Security/hash.security");
class UserService {
    constructor() { }
    changePassword = async (req, res) => {
        const { oldPassword, newPassword } = req.body;
        const user = req.user;
        if (!(await (0, hash_security_1.compareHash)(oldPassword, user.password)))
            throw new error_response_1.BadRequestException("Incorrect Password");
        // Already hashed pre save in user.model.ts
        // user.password = await generateHash(newPassword);
        user.password = newPassword;
        user.$inc("__v", 1);
        await user.save();
        return res.status(200).json({ message: "done" });
    };
}
exports.default = new UserService();
