"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeviceStatusEnum = void 0;
var DeviceStatusEnum;
(function (DeviceStatusEnum) {
    DeviceStatusEnum["Active"] = "ACTIVE";
    DeviceStatusEnum["Paused"] = "PAUSED";
    DeviceStatusEnum["Stopped"] = "STOPPED";
    // Disabled = "DISABLED", // صاحب الحساب أو Admin عطّل الجهاز
    // Suspended = "SUSPENDED", // تم إيقاف الجهاز مؤقتًا بسبب مخالفة أو مشكلة أمنية أو إدارية	Admin / System
})(DeviceStatusEnum || (exports.DeviceStatusEnum = DeviceStatusEnum = {}));
