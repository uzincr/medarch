import { InnService } from './inn.service';
export declare class InnController {
    private readonly innService;
    constructor(innService: InnService);
    findAll(search?: string): Promise<{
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
