import { Staff } from '../staff/staff.types';
import { Loan, LoanStatus } from '../loans/loan.types';
export declare class DataService {
    private staffs;
    private loans;
    constructor();
    findStaffByEmail(email: string): Staff;
    getLoans(): Loan[];
    getLoansByStatus(status?: LoanStatus): Loan[];
    getLoansByUserEmail(email: string): Loan[];
    getExpiredLoans(now?: Date): Loan[];
    deleteLoanById(loanId: string): Loan;
}
