export declare class EncryptionService {
    private readonly algorithm;
    private readonly keyLength;
    private readonly ivLength;
    private readonly saltLength;
    private readonly tagLength;
    private getKey;
    encrypt(text: string, secretKey?: string): string;
    decrypt(encryptedText: string, secretKey?: string): string;
}
