"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const data_service_1 = require("../data-store/data.service");
const crypto = require("crypto");
let AuthService = class AuthService {
    constructor(data, jwt) {
        this.data = data;
        this.jwt = jwt;
        this.blacklisted = new Set();
    }
    async validateAndLogin(email, password) {
        const staff = this.data.findStaffByEmail(email);
        if (!staff || staff.password !== password) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        const jti = crypto.randomUUID();
        const token = await this.jwt.signAsync({ sub: staff.id, email: staff.email, role: staff.role, jti }, { expiresIn: process.env.JWT_EXPIRES || '2h' });
        return { token, jti, staff: { id: staff.id, name: staff.name, email: staff.email, role: staff.role } };
    }
    blacklist(jti) { this.blacklisted.add(jti); }
    isBlacklisted(jti) { return !!(jti && this.blacklisted.has(jti)); }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [data_service_1.DataService, jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map