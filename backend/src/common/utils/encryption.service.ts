import { Injectable } from '@nestjs/common';
import * as crypto from 'crypto';

@Injectable()
export class EncryptionService {
  private readonly algorithm = 'aes-256-gcm';
  private readonly keyLength = 32;
  private readonly ivLength = 16;
  private readonly saltLength = 64;
  private readonly tagLength = 16;

  // Derive a strong 32-byte key from the environment key or user biometric key
  private getKey(secret: string, salt: Buffer): Buffer {
    return crypto.pbkdf2Sync(secret, salt, 100000, this.keyLength, 'sha512');
  }

  encrypt(text: string, secretKey: string = process.env.ENCRYPTION_KEY || ''): string {
    if (!secretKey) throw new Error('Encryption key is not defined');
    
    const iv = crypto.randomBytes(this.ivLength);
    const salt = crypto.randomBytes(this.saltLength);
    const key = this.getKey(secretKey, salt);
    
    const cipher = crypto.createCipheriv(this.algorithm, key, iv);
    
    const encrypted = Buffer.concat([cipher.update(text, 'utf8'), cipher.final()]);
    const tag = cipher.getAuthTag();

    // Format: base64(salt:iv:tag:encrypted)
    return Buffer.concat([salt, iv, tag, encrypted]).toString('base64');
  }

  decrypt(encryptedText: string, secretKey: string = process.env.ENCRYPTION_KEY || ''): string {
    if (!secretKey) throw new Error('Encryption key is not defined');

    const buffer = Buffer.from(encryptedText, 'base64');
    
    const salt = buffer.subarray(0, this.saltLength);
    const iv = buffer.subarray(this.saltLength, this.saltLength + this.ivLength);
    const tag = buffer.subarray(this.saltLength + this.ivLength, this.saltLength + this.ivLength + this.tagLength);
    const encrypted = buffer.subarray(this.saltLength + this.ivLength + this.tagLength);

    const key = this.getKey(secretKey, salt);
    
    const decipher = crypto.createDecipheriv(this.algorithm, key, iv);
    decipher.setAuthTag(tag);
    
    return decipher.update(encrypted) + decipher.final('utf8');
  }
}
