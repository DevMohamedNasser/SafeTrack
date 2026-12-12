"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const chalk_1 = __importDefault(require("chalk"));
const exqx_service_1 = __importDefault(require("../Modules/EMQX/exqx.service"));
const EMQXConnection = async () => {
    try {
        const result = await exqx_service_1.default.testEMQXConnection();
        console.log(chalk_1.default.bgGreen("EMQX Connected Successfully!"));
        console.log(result);
    }
    catch (error) {
        console.error(chalk_1.default.red("EMQX Connection Failed:"), error.response?.data || error.message);
    }
};
exports.default = EMQXConnection;
