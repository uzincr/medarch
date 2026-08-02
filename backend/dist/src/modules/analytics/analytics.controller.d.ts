import { AnalyticsService } from './analytics.service';
export declare class AnalyticsController {
    private readonly analyticsService;
    constructor(analyticsService: AnalyticsService);
    getDashboard(): Promise<{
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
