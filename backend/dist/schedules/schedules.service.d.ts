import { CreateScheduleDto } from './dto/create-schedule.dto';
import { PrismaService } from '../prisma.service';
export declare class SchedulesService {
    private prisma;
    constructor(prisma: PrismaService);
    upsert(createScheduleDto: CreateScheduleDto, userId: string): Promise<{
        id: string;
        userId: string;
        dayOfWeek: number;
        startTime: number;
        endTime: number;
    }>;
    findAll(userId: string): import(".prisma/client").Prisma.PrismaPromise<{
        id: string;
        userId: string;
        dayOfWeek: number;
        startTime: number;
        endTime: number;
    }[]>;
    findGlobal(): import(".prisma/client").Prisma.PrismaPromise<{
        id: string;
        userId: string;
        dayOfWeek: number;
        startTime: number;
        endTime: number;
    }[]>;
    remove(id: string): string;
}
