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
exports.PharmacyService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let PharmacyService = class PharmacyService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async dispense(pharmacistId, dispenseDto) {
        return this.prisma.$transaction(async (tx) => {
            const item = await tx.prescriptionItem.findUnique({
                where: { id: dispenseDto.prescriptionItemId },
                include: { prescription: true },
            });
            if (!item) {
                throw new common_1.NotFoundException('Prescription item not found');
            }
            if (item.prescription.status === 'EXPIRED' || item.prescription.status === 'COMPLETED') {
                throw new common_1.BadRequestException('Prescription is no longer valid for dispensing');
            }
            if (item.dispensedQuantity + dispenseDto.quantity > item.totalQuantity) {
                throw new common_1.BadRequestException(`Cannot dispense more than prescribed. Allowed: ${item.totalQuantity - item.dispensedQuantity}`);
            }
            await tx.dispenseHistory.create({
                data: {
                    prescriptionItemId: dispenseDto.prescriptionItemId,
                    pharmacyId: dispenseDto.pharmacyId,
                    pharmacistId,
                    commercialBrandName: dispenseDto.commercialBrandName,
                    quantity: dispenseDto.quantity,
                    totalPrice: dispenseDto.totalPrice,
                },
            });
            const updatedItem = await tx.prescriptionItem.update({
                where: { id: dispenseDto.prescriptionItemId },
                data: {
                    dispensedQuantity: { increment: dispenseDto.quantity },
                },
            });
            const allItems = await tx.prescriptionItem.findMany({
                where: { prescriptionId: item.prescriptionId },
            });
            const isCompleted = allItems.every((i) => i.dispensedQuantity >= i.totalQuantity);
            await tx.prescription.update({
                where: { id: item.prescriptionId },
                data: { status: isCompleted ? 'COMPLETED' : 'PARTIAL' },
            });
            return { success: true, updatedItem };
        });
    }
};
exports.PharmacyService = PharmacyService;
exports.PharmacyService = PharmacyService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PharmacyService);
//# sourceMappingURL=pharmacy.service.js.map