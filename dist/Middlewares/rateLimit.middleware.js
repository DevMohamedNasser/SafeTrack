"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_rate_limit_1 = require("express-rate-limit");
const config_service_1 = require("../Config/config.service");
const limiter = (0, express_rate_limit_1.rateLimit)({
    windowMs: config_service_1.env.WINDOW_MS,
    limit: config_service_1.env.RATE_LIMIT,
    message: {
        status: 429,
        message: "Too Many Requests, plz try later",
    },
    standardHeaders: "draft-8",
    legacyHeaders: false,
});
exports.default = limiter;
