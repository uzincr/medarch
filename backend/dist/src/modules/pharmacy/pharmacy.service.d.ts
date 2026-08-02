import { PrismaService } from '../../prisma/prisma.service';
import { DispenseDto } from './dto/dispense.dto';
export declare class PharmacyService {
    private prisma;
    constructor(prisma: PrismaService);
    dispense(pharmacistId: string, dispenseDto: DispenseDto): Promise<{
        success: boolean;
        updatedItem: {
            id: string;
            innId: string;
            dosage: string;
            totalQuantity: number;
            dispensedQuantity: number;
            prescriptionId: string;
        };
    }>;
}
