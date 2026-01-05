import { SchedulesService } from './schedules.service';
import { CreateScheduleDto } from './dto/create-schedule.dto';
export declare class SchedulesController {
    private readonly schedulesService;
    constructor(schedulesService: SchedulesService);
    create(createScheduleDto: CreateScheduleDto, req: any): Promise<{
        id: string;
        userId: string;
        dayOfWeek: number;
        startTime: number;
        endTime: number;
    }>;
    findAll(req: any): import(".prisma/client").Prisma.PrismaPromise<{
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
}
