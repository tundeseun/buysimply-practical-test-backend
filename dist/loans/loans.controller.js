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
exports.LoansController = void 0;
const common_1 = require("@nestjs/common");
const loans_service_1 = require("./loans.service");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
let LoansController = class LoansController {
    constructor(loans) {
        this.loans = loans;
    }
    findAll(status, req) {
        var _a, _b;
        const role = (_b = (_a = req.user) === null || _a === void 0 ? void 0 : _a.role) !== null && _b !== void 0 ? _b : 'staff';
        return { loans: this.loans.list(role, status) };
    }
    findByEmail(userEmail, req) {
        var _a, _b;
        const role = (_b = (_a = req.user) === null || _a === void 0 ? void 0 : _a.role) !== null && _b !== void 0 ? _b : 'staff';
        return { loans: this.loans.byUserEmail(role, userEmail) };
    }
    expired(req) {
        var _a, _b;
        const role = (_b = (_a = req.user) === null || _a === void 0 ? void 0 : _a.role) !== null && _b !== void 0 ? _b : 'staff';
        return { loans: this.loans.expired(role) };
    }
    remove(loanId) {
        const removed = this.loans.delete(loanId);
        return { message: 'Loan deleted', loan: removed };
    }
};
exports.LoansController = LoansController;
__decorate([
    (0, common_1.Get)('loans'),
    (0, roles_decorator_1.Roles)('staff', 'admin', 'superAdmin'),
    __param(0, (0, common_1.Query)('status')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], LoansController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('loans/:userEmail/get'),
    (0, roles_decorator_1.Roles)('staff', 'admin', 'superAdmin'),
    __param(0, (0, common_1.Param)('userEmail')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], LoansController.prototype, "findByEmail", null);
__decorate([
    (0, common_1.Get)('loans/expired'),
    (0, roles_decorator_1.Roles)('staff', 'admin', 'superAdmin'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], LoansController.prototype, "expired", null);
__decorate([
    (0, common_1.Delete)('loan/:loanId/delete'),
    (0, roles_decorator_1.Roles)('superAdmin'),
    __param(0, (0, common_1.Param)('loanId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LoansController.prototype, "remove", null);
exports.LoansController = LoansController = __decorate([
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [loans_service_1.LoansService])
], LoansController);
//# sourceMappingURL=loans.controller.js.map