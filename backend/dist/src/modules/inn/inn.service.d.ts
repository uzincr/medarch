import { PrismaService } from '../../prisma/prisma.service';
export declare class InnService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(searchTerm?: string): Promise<{
        id: string;
        innName: string;
        atcCode: string | null;
        contraindications: string | null;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        innName: string;
        atcCode: string | null;
        contraindications: string | null;
    }>;
}
