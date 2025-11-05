import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { Serialize } from 'src/intereptors/serialize.interceptor';
import { CurrentUser } from 'src/users/decorators/current-user.decorator';
import { AuthGuard } from 'src/users/guards/auth.guard';
import { User } from 'src/users/user.entity';
import { ApproveReportDto } from './dtos/approve-report.dto';
import { CreateReportDto } from './dtos/create-report.dto';
import { GetEstimateDto } from './dtos/get-estimate.dto';
import { ReportDto } from './dtos/report.dto';
import { ReportsService } from './reports.service';
import { AdminGuard } from 'src/guards/admin.guard';

@Controller('reports')
export class ReportsController {
  constructor(private reportsService: ReportsService) {}
  @Post()
  @UseGuards(AuthGuard)
  @Serialize(ReportDto)
  createReport(@Body() input: CreateReportDto, @CurrentUser() user: User) {
    return this.reportsService.create(input, user);
  }

  @Patch('/:id')
  @UseGuards(AuthGuard, AdminGuard)
  approveReport(
    @Param('id', ParseIntPipe) id: number,
    @Body() input: ApproveReportDto,
  ) {
    return this.reportsService.changeApproval(id, input.approved);
  }

  @Get()
  getEstimate(@Query() input: GetEstimateDto) {
    return this.reportsService.createEstimate(input);
  }
}
