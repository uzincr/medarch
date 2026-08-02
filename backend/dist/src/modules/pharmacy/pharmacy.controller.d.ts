import { PharmacyService } from './pharmacy.service';
import { DispenseDto } from './dto/dispense.dto';
export declare class PharmacyController {
    private readonly pharmacyService;
    constructor(pharmacyService: PharmacyService);
    dispense(dispenseDto: DispenseDto, user: any): Promise<{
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
