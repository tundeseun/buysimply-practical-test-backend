import { LoansService } from './loans.service';
export declare class LoansController {
    private loans;
    constructor(loans: LoansService);
    findAll(status: 'pending' | 'active', req: any): {
        loans: (import("./loan.types").Loan | (Omit<import("./loan.types").Loan, "applicant"> & {
            applicant: {
                name: string;
                email: string;
                telephone: string;
            };
        }))[];
    };
    findByEmail(userEmail: string, req: any): {
        loans: (import("./loan.types").Loan | (Omit<import("./loan.types").Loan, "applicant"> & {
            applicant: {
                name: string;
                email: string;
                telephone: string;
            };
        }))[];
    };
    expired(req: any): {
        loans: (import("./loan.types").Loan | (Omit<import("./loan.types").Loan, "applicant"> & {
            applicant: {
                name: string;
                email: string;
                telephone: string;
            };
        }))[];
    };
    remove(loanId: string): {
        message: string;
        loan: import("./loan.types").Loan;
    };
}
