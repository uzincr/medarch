import { PrismaService } from '../../prisma/prisma.service';
import { CreatePrescriptionDto } from './dto/create-prescription.dto';
export declare class PrescriptionService {
    private prisma;
    constructor(prisma: PrismaService);
    create(doctorId: string, createPrescriptionDto: CreatePrescriptionDto): Promise<{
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
    findByQrHash(qrHash: string): Promise<{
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
