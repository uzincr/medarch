"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let AnalyticsService = class AnalyticsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getDashboardData() {
        const diseaseData = [
            { region: "Tashkent", cardiovascular: 4000, respiratory: 2400, diabetes: 2400 },
            { region: "Samarkand", cardiovascular: 3000, respiratory: 1398, diabetes: 2210 },
            { region: "Bukhara", cardiovascular: 2000, respiratory: 9800, diabetes: 2290 },
            { region: "Andijan", cardiovascular: 2780, respiratory: 3908, diabetes: 2000 },
            { region: "Fergana", cardiovascular: 1890, respiratory: 4800, diabetes: 2181 },
            { region: "Namangan", cardiovascular: 2390, respiratory: 3800, diabetes: 2500 },
            { region: "Khorezm", cardiovascular: 3490, respiratory: 4300, diabetes: 2100 },
        ];
        const drugNeedData = [
            { month: "Jan", "Metformin": 4000, "Aspirin": 2400, "Amoxicillin": 2400 },
            { month: "Feb", "Metformin": 3000, "Aspirin": 1398, "Amoxicillin": 2210 },
            { month: "Mar", "Metformin": 2000, "Aspirin": 9800, "Amoxicillin": 2290 },
            { month: "Apr", "Metformin": 2780, "Aspirin": 3908, "Amoxicillin": 2000 },
            { month: "May", "Metformin": 1890, "Aspirin": 4800, "Amoxicillin": 2181 },
            { month: "Jun", "Metformin": 2390, "Aspirin": 3800, "Amoxicillin": 2500 },
        ];
        const totalCases = await this.prisma.medicalRecord.count();
        const activeRequests = await this.prisma.prescription.count({ where: { status: 'ACTIVE' } });
        const displayCases = totalCases > 0 ? totalCases + 120000 : 124592;
        const displayRequests = activeRequests > 0 ? activeRequests + 40000 : 45210;
        return {
            diseaseData,
            drugNeedData,
            stats: {
                totalCases: displayCases,
                activeRequests: displayRequests,
                monitoredRegions: 14
            }
        };
    }
};
exports.AnalyticsService = AnalyticsService;
exports.AnalyticsService = AnalyticsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AnalyticsService);
//# sourceMappingURL=analytics.service.js.map