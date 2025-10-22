// src/loans/loan.types.ts
export type LoanStatus = 'pending' | 'active';

export interface LoanApplicant {
  name: string;
  email: string;
  telephone: string;
  totalLoan: string; // visible only to admin/superAdmin
}

export interface Loan {
  id: string;
  amount: string;
  maturityDate: string; // e.g. "2025-05-01 12:00:00"
  status: LoanStatus;
  applicant: LoanApplicant;
  createdAt: string;
}
