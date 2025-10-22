import { Module } from '@nestjs/common';
import { LoansController } from './loans.controller';
import { LoansService } from './loans.service';
import { DataService } from '../data-store/data.service';

@Module({
  controllers: [LoansController],
  providers: [LoansService, DataService],
})
export class LoansModule {}
