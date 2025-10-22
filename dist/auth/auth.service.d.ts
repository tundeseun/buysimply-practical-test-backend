import { JwtService } from '@nestjs/jwt';
import { DataService } from '../data-store/data.service';
export declare class AuthService {
    private data;
    private jwt;
    private blacklisted;
    constructor(data: DataService, jwt: JwtService);
    validateAndLogin(email: string, password: string): Promise<{
        token: string;
        jti: `${string}-${string}-${string}-${string}-${string}`;
        staff: {
            id: number;
            name: string;
            email: string;
            role: import("../staff/staff.types").Role;
        };
    }>;
    blacklist(jti: string): void;
    isBlacklisted(jti?: string): boolean;
}
