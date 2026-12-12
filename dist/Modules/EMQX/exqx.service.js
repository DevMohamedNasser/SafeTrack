"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_service_1 = require("../../Config/config.service");
class EMQXService {
    constructor() { }
    testEMQXConnection = async () => {
        const baseURL = config_service_1.env.EMQX_API_BASE_URL;
        const credentials = Buffer.from(`${config_service_1.env.EMQX_APP_ID}:${config_service_1.env.EMQX_APP_SECRET}`).toString("base64");
        const response = await fetch(`${baseURL}/clients`, {
            method: "GET",
            headers: {
                Authorization: `Basic ${credentials}`,
                "Content-Type": "application/json",
            },
            signal: AbortSignal.timeout(10000),
        });
        const data = await response.json();
        if (!response.ok) {
            throw new Error(`EMQX API Error ${response.status}: ${JSON.stringify(data)}`);
        }
        return data;
    };
}
exports.default = new EMQXService();
