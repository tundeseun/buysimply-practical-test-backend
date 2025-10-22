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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const public_decorator_1 = require("../common/decorators/public.decorator");
const auth_service_1 = require("./auth.service");
const login_dto_1 = require("./dto/login.dto");
const jwt_1 = require("@nestjs/jwt");
let AuthController = class AuthController {
    constructor(auth, jwt) {
        this.auth = auth;
        this.jwt = jwt;
    }
    async login(dto, res) {
        const { token, staff } = await this.auth.validateAndLogin(dto.email, dto.password);
        res.cookie('token', token, {
            httpOnly: true,
            secure: (process.env.COOKIE_SECURE === 'true'),
            sameSite: 'lax',
            maxAge: 1000 * 60 * 60 * 2,
        });
        return { message: 'Login successful', user: staff, token };
    }
    async logout(req, res) {
        var _a, _b;
        const bearer = (_a = req.headers['authorization']) === null || _a === void 0 ? void 0 : _a.toString();
        const raw = (bearer === null || bearer === void 0 ? void 0 : bearer.startsWith('Bearer ')) ? bearer.slice(7) : (_b = req.cookies) === null || _b === void 0 ? void 0 : _b.token;
        if (raw) {
            try {
                const payload = await this.jwt.verifyAsync(raw, { secret: process.env.JWT_SECRET });
                if (payload === null || payload === void 0 ? void 0 : payload.jti) {
                }
            }
            catch (_c) { }
        }
        res.clearCookie('token');
        return { message: 'Logged out' };
    }
    getMe(req) { return { user: req.user }; }
};
exports.AuthController = AuthController;
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Post)('login'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [login_dto_1.LoginDto, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    (0, common_1.Post)('logout'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "logout", null);
__decorate([
    (0, common_1.Get)('me'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "getMe", null);
exports.AuthController = AuthController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [auth_service_1.AuthService, jwt_1.JwtService])
], AuthController);
//# sourceMappingURL=auth.controller.js.map