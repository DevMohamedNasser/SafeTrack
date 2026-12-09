"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProviderEnum = exports.RoleEnum = exports.GenderEnum = void 0;
var GenderEnum;
(function (GenderEnum) {
    GenderEnum["Male"] = "MALE";
    GenderEnum["Female"] = "FEMALE";
})(GenderEnum || (exports.GenderEnum = GenderEnum = {}));
var RoleEnum;
(function (RoleEnum) {
    RoleEnum["User"] = "USER";
    // Patient = "PATIENT",
    // CareGiver = "CAREGIVER",
    // HealthCare = "HEALTHCARE",
    RoleEnum["Admin"] = "ADMIN";
})(RoleEnum || (exports.RoleEnum = RoleEnum = {}));
var ProviderEnum;
(function (ProviderEnum) {
    ProviderEnum[ProviderEnum["System"] = 0] = "System";
    ProviderEnum[ProviderEnum["Google"] = 1] = "Google";
})(ProviderEnum || (exports.ProviderEnum = ProviderEnum = {}));
