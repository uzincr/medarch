import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { DispenseDto } from './dto/dispense.dto';

@Injectable()
export class PharmacyService {
  constructor(private prisma: PrismaService) {}

  async dispense(pharmacistId: string, dispenseDto: DispenseDto) {
    return this.prisma.$transaction(async (tx) => {
      const item = await tx.prescriptionItem.findUnique({
        where: { id: dispenseDto.prescriptionItemId },
        include: { prescription: true },
      });

      if (!item) {
        throw new NotFoundException('Prescription item not found');
      }

      if (item.prescription.status === 'EXPIRED' || item.prescription.status === 'COMPLETED') {
        throw new BadRequestException('Prescription is no longer valid for dispensing');
      }

      if (item.dispensedQuantity + dispenseDto.quantity > item.totalQuantity) {
        throw new BadRequestException(
          `Cannot dispense more than prescribed. Allowed: ${item.totalQuantity - item.dispensedQuantity}`,
        );
      }

      // Record the dispense history (Audit)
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

      // Update the item dispensed quantity
      const updatedItem = await tx.prescriptionItem.update({
        where: { id: dispenseDto.prescriptionItemId },
        data: {
          dispensedQuantity: { increment: dispenseDto.quantity },
        },
      });

      // Check if all items in the prescription are fully dispensed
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
}
