import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
export declare class AuthController {
    private auth;
    private jwt;
    constructor(auth: AuthService, jwt: JwtService);
    login(dto: LoginDto, res: any): Promise<{
        message: string;
        user: {
            id: number;
            name: string;
            email: string;
            role: import("../staff/staff.types").Role;
        };
        token: string;
    }>;
    logout(req: any, res: any): Promise<{
        message: string;
    }>;
    getMe(req: any): {
        user: any;
    };
}
