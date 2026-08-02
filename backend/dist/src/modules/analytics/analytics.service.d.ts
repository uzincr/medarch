import { PrismaService } from '../../prisma/prisma.service';
export declare class AnalyticsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getDashboardData(): Promise<{
        diseaseData: {
            region: string;
            cardiovascular: number;
            respiratory: number;
            diabetes: number;
        }[];
        drugNeedData: {
            month: string;
            Metformin: number;
            Aspirin: number;
            Amoxicillin: number;
        }[];
        stats: {
            totalCases: number;
            activeRequests: number;
            monitoredRegions: number;
        };
    }>;
}
