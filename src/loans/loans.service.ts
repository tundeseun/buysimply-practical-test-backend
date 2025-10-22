// src/loans/loans.service.ts
import { Injectable } from '@nestjs/common';
import { DataService } from '../data-store/data.service';
import { Role } from '../common/decorators/roles.decorator';
import { Loan, LoanStatus, LoanApplicant } from './loan.types';

// For normal staff, we hide applicant.totalLoan
type RedactedApplicant = Omit<LoanApplicant, 'totalLoan'>;
type RedactedLoan = Omit<Loan, 'applicant'> & { applicant: RedactedApplicant };

@Injectable()
export class LoansService {
  constructor(private readonly data: DataService) {}

  // Return either the full loan (admin/superAdmin) or a redacted one (staff)
  private scrub(loan: Loan, role: Role): Loan | RedactedLoan {
    if (role === 'admin' || role === 'superAdmin') return loan;

    const { applicant, ...rest } = loan;
    const { totalLoan, ...appRest } = applicant; // remove totalLoan
    return { ...rest, applicant: appRest };
  }

  list(role: Role, status?: LoanStatus): Array<Loan | RedactedLoan> {
    const loans = this.data.getLoansByStatus(status);
    return loans.map((l) => this.scrub(l, role));
  }

  byUserEmail(role: Role, email: string): Array<Loan | RedactedLoan> {
    const loans = this.data.getLoansByUserEmail(email);
    return loans.map((l) => this.scrub(l, role));
  }

  expired(role: Role, now: Date = new Date()): Array<Loan | RedactedLoan> {
    const loans = this.data.getExpiredLoans(now);
    return loans.map((l) => this.scrub(l, role));
  }

  // Delete returns the actual Loan that was removed (DataService returns Loan)
  delete(loanId: string): Loan {
    return this.data.deleteLoanById(loanId);
  }
}
