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
exports.DataService = void 0;
const common_1 = require("@nestjs/common");
const fs = require("fs");
const path = require("path");
let DataService = class DataService {
    constructor() {
        this.staffs = [];
        this.loans = [];
        const dataDir = path.join(process.cwd(), 'src', 'data');
        this.staffs = JSON.parse(fs.readFileSync(path.join(dataDir, 'staffs.json'), 'utf8'));
        this.loans = JSON.parse(fs.readFileSync(path.join(dataDir, 'loans.json'), 'utf8'));
    }
    findStaffByEmail(email) {
        return this.staffs.find((s) => s.email.toLowerCase() === email.toLowerCase());
    }
    getLoans() { return this.loans; }
    getLoansByStatus(status) {
        if (!status)
            return this.loans;
        return this.loans.filter(l => l.status === status);
    }
    getLoansByUserEmail(email) {
        return this.loans.filter(l => l.applicant.email.toLowerCase() === email.toLowerCase());
    }
    getExpiredLoans(now = new Date()) {
        return this.loans.filter(l => new Date(l.maturityDate) < now);
    }
    deleteLoanById(loanId) {
        const idx = this.loans.findIndex(l => l.id === loanId);
        if (idx < 0)
            throw new common_1.NotFoundException('Loan not found');
        const [removed] = this.loans.splice(idx, 1);
        return removed;
    }
};
exports.DataService = DataService;
exports.DataService = DataService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], DataService);
//# sourceMappingURL=data.service.js.map