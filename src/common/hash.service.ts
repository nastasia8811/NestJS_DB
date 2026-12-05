import { Injectable } from '@nestjs/common';

@Injectable()
export class HashService {
    EncodeString(str: string): string {
        return Buffer.from(str, 'utf-8').toString('base64');
    }

    DecodeString(str: string): string {
        return Buffer.from(str, 'base64').toString('utf-8');
    }
}