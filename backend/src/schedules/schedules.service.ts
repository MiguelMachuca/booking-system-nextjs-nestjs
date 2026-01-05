import { Injectable } from '@nestjs/common';
import { CreateScheduleDto } from './dto/create-schedule.dto';
import { UpdateScheduleDto } from './dto/update-schedule.dto';
import { PrismaService } from '../prisma.service';

@Injectable()
export class SchedulesService {
  constructor(private prisma: PrismaService) { }

  async upsert(createScheduleDto: CreateScheduleDto, userId: string) {
    const { dayOfWeek, startTime, endTime } = createScheduleDto;

    // Find if exists to update, or create new
    return this.prisma.schedule.upsert({
      where: {
        userId_dayOfWeek: {
          userId,
          dayOfWeek,
        },
      },
      update: {
        startTime,
        endTime,
      },
      create: {
        userId,
        dayOfWeek,
        startTime,
        endTime,
      },
    });
  }

  findAll(userId: string) {
    return this.prisma.schedule.findMany({
      where: { userId },
      orderBy: { dayOfWeek: 'asc' },
    });
  }

  // Returns all schedules, effectively defining "System Availability"
  findGlobal() {
    return this.prisma.schedule.findMany({
      orderBy: { dayOfWeek: 'asc' },
    });
  }

  // Not used yet, but standard CRUD
  remove(id: string) {
    return `This action removes a #${id} schedule`;
  }
}
