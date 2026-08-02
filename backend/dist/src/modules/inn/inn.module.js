"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InnModule = void 0;
const common_1 = require("@nestjs/common");
const inn_service_1 = require("./inn.service");
const inn_controller_1 = require("./inn.controller");
const prisma_module_1 = require("../../prisma/prisma.module");
let InnModule = class InnModule {
};
exports.InnModule = InnModule;
exports.InnModule = InnModule = __decorate([
    (0, common_1.Module)({
        imports: [prisma_module_1.PrismaModule],
        providers: [inn_service_1.InnService],
        controllers: [inn_controller_1.InnController]
    })
], InnModule);
//# sourceMappingURL=inn.module.js.map