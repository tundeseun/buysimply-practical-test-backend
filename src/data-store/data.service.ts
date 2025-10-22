// src/data-store/data.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { Staff } from '../staff/staff.types';
import { Loan, LoanStatus } from '../loans/loan.types'; // <-- important

@Injectable()
export class DataService {
  private staffs: Staff[] = [];
  private loans: Loan[] = [];

  constructor() {
    const dataDir = path.join(process.cwd(), 'src', 'data');
    this.staffs = JSON.parse(fs.readFileSync(path.join(dataDir, 'staffs.json'), 'utf8'));
    this.loans  = JSON.parse(fs.readFileSync(path.join(dataDir, 'loans.json'), 'utf8'));
  }

  findStaffByEmail(email: string) {
    return this.staffs.find((s) => s.email.toLowerCase() === email.toLowerCase());
  }

  getLoans() { return this.loans; }

  getLoansByStatus(status?: LoanStatus) {
    if (!status) return this.loans;
    return this.loans.filter(l => l.status === status);
  }

  getLoansByUserEmail(email: string) {
    return this.loans.filter(l => l.applicant.email.toLowerCase() === email.toLowerCase());
  }

  getExpiredLoans(now = new Date()) {
    return this.loans.filter(l => new Date(l.maturityDate) < now);
  }

  deleteLoanById(loanId: string) {
    const idx = this.loans.findIndex(l => l.id === loanId);
    if (idx < 0) throw new NotFoundException('Loan not found');
    const [removed] = this.loans.splice(idx, 1);
    return removed; // type: Loan
  }
}
