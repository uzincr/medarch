import { PrescriptionService } from './prescription.service';
import { CreatePrescriptionDto } from './dto/create-prescription.dto';
export declare class PrescriptionController {
    private readonly prescriptionService;
    constructor(prescriptionService: PrescriptionService);
    create(createPrescriptionDto: CreatePrescriptionDto, user: any): Promise<{
        items: {
            id: string;
            innId: string;
            dosage: string;
            totalQuantity: number;
            dispensedQuantity: number;
            prescriptionId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        patientId: string;
        qrHash: string;
        status: import("@prisma/client").$Enums.PrescriptionStatus;
        expiresAt: Date;
        doctorId: string;
    }>;
    findByQr(hash: string): Promise<{
        items: ({
            inn: {
                id: string;
                innName: string;
                atcCode: string | null;
                contraindications: string | null;
            };
        } & {
            id: string;
            innId: string;
            dosage: string;
            totalQuantity: number;
            dispensedQuantity: number;
            prescriptionId: string;
        })[];
        patient: {
            id: string;
            email: string;
        };
        doctor: {
            id: string;
            email: string;
        };
    } & {
        id: string;
        createdAt: Date;
        patientId: string;
        qrHash: string;
        status: import("@prisma/client").$Enums.PrescriptionStatus;
        expiresAt: Date;
        doctorId: string;
    }>;
}
