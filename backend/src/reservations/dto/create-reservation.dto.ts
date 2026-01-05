import { IsDateString, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateReservationDto {
    @IsNotEmpty()
    @IsDateString()
    startAt: string;

    @IsNotEmpty()
    @IsDateString()
    endAt: string;

    @IsOptional()
    @IsString()
    userId?: string;
}
