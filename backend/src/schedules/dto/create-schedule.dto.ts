import { IsInt, Min, Max } from 'class-validator';

export class CreateScheduleDto {
    @IsInt()
    @Min(0)
    @Max(6)
    dayOfWeek: number;

    @IsInt()
    @Min(0)
    @Max(1440) // 24 * 60
    startTime: number;

    @IsInt()
    @Min(0)
    @Max(1440)
    endTime: number;
}
