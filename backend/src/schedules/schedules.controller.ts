import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { SchedulesService } from './schedules.service';
import { CreateScheduleDto } from './dto/create-schedule.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('schedules')
export class SchedulesController {
  constructor(private readonly schedulesService: SchedulesService) { }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() createScheduleDto: CreateScheduleDto, @Request() req: any) {
    return this.schedulesService.upsert(createScheduleDto, req.user.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  findAll(@Request() req: any) {
    return this.schedulesService.findAll(req.user.userId);
  }

  // Helper for Frontend Calendar to get "Global" availability
  @Get('global')
  findGlobal() {
    return this.schedulesService.findGlobal();
  }
}
