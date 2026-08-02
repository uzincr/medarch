"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const prisma_module_1 = require("./prisma/prisma.module");
const auth_module_1 = require("./auth/auth.module");
const encryption_service_1 = require("./common/utils/encryption.service");
const prescription_module_1 = require("./modules/prescription/prescription.module");
const pharmacy_module_1 = require("./modules/pharmacy/pharmacy.module");
const inn_module_1 = require("./modules/inn/inn.module");
const analytics_module_1 = require("./modules/analytics/analytics.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [config_1.ConfigModule.forRoot({ isGlobal: true }), prisma_module_1.PrismaModule, auth_module_1.AuthModule, prescription_module_1.PrescriptionModule, pharmacy_module_1.PharmacyModule, inn_module_1.InnModule, analytics_module_1.AnalyticsModule],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService, encryption_service_1.EncryptionService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map