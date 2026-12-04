"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.compareHash = exports.generateHash = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const config_service_1 = require("../../Config/config.service");
const generateHash = async (data, salt = config_service_1.env.SALT) => {
    return await bcrypt_1.default.hash(data, salt);
};
exports.generateHash = generateHash;
const compareHash = async (plainTxt, cipherTxt) => {
    return await bcrypt_1.default.compare(plainTxt, cipherTxt);
};
exports.compareHash = compareHash;
