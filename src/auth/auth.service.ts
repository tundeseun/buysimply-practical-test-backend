import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { DataService } from '../data-store/data.service';
import * as crypto from 'crypto';

@Injectable()
export class AuthService {
  private blacklisted = new Set<string>();

  constructor(private data: DataService, private jwt: JwtService) {}

  async validateAndLogin(email: string, password: string) {
    const staff = this.data.findStaffByEmail(email);
    if (!staff || staff.password !== password) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const jti = crypto.randomUUID();
    const token = await this.jwt.signAsync(
      { sub: staff.id, email: staff.email, role: staff.role, jti },
      { expiresIn: process.env.JWT_EXPIRES || '2h' },
    );
    return { token, jti, staff: { id: staff.id, name: staff.name, email: staff.email, role: staff.role } };
  }

  blacklist(jti: string) { this.blacklisted.add(jti); }
  isBlacklisted(jti?: string) { return !!(jti && this.blacklisted.has(jti)); }
}
