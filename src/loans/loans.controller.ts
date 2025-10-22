import { Controller, Delete, Get, Param, Query, Req } from '@nestjs/common';
import { LoansService } from './loans.service';
import { Roles } from '../common/decorators/roles.decorator';

@Controller()
export class LoansController {
  constructor(private loans: LoansService) {}

  @Get('loans')
  @Roles('staff', 'admin', 'superAdmin')
  findAll(@Query('status') status: 'pending' | 'active', @Req() req: any) {
    const role = req.user?.role ?? 'staff';
    return { loans: this.loans.list(role, status) };
  }

  @Get('loans/:userEmail/get')
  @Roles('staff', 'admin', 'superAdmin')
  findByEmail(@Param('userEmail') userEmail: string, @Req() req: any) {
    const role = req.user?.role ?? 'staff';
    return { loans: this.loans.byUserEmail(role, userEmail) };
  }

  @Get('loans/expired')
  @Roles('staff', 'admin', 'superAdmin')
  expired(@Req() req: any) {
    const role = req.user?.role ?? 'staff';
    return { loans: this.loans.expired(role) };
  }

  @Delete('loan/:loanId/delete')
  @Roles('superAdmin')
  remove(@Param('loanId') loanId: string) {
    const removed = this.loans.delete(loanId);
    return { message: 'Loan deleted', loan: removed };
  }
}
