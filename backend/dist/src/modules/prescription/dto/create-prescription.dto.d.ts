declare class PrescriptionItemDto {
    innId: string;
    dosage: string;
    totalQuantity: number;
}
export declare class CreatePrescriptionDto {
    patientId: string;
    items: PrescriptionItemDto[];
}
export {};
