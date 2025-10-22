import { DataService } from '../data-store/data.service';
import { Role } from '../common/decorators/roles.decorator';
import { Loan, LoanStatus, LoanApplicant } from './loan.types';
type RedactedApplicant = Omit<LoanApplicant, 'totalLoan'>;
type RedactedLoan = Omit<Loan, 'applicant'> & {
    applicant: RedactedApplicant;
};
export declare class LoansService {
    private readonly data;
    constructor(data: DataService);
    private scrub;
    list(role: Role, status?: LoanStatus): Array<Loan | RedactedLoan>;
    byUserEmail(role: Role, email: string): Array<Loan | RedactedLoan>;
    expired(role: Role, now?: Date): Array<Loan | RedactedLoan>;
    delete(loanId: string): Loan;
}
export {};
