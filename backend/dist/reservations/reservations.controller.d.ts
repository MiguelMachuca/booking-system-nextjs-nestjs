import { ReservationsService } from './reservations.service';
import { CreateReservationDto } from './dto/create-reservation.dto';
export declare class ReservationsController {
    private readonly reservationsService;
    constructor(reservationsService: ReservationsService);
    create(createReservationDto: CreateReservationDto, req: any): Promise<{
        id: string;
        userId: string;
        startAt: Date;
        endAt: Date;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findAllMine(req: any): Promise<{
        id: string;
        userId: string;
        startAt: Date;
        endAt: Date;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findAll(): Promise<{
        id: string;
        userId: string;
        startAt: Date;
        endAt: Date;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    remove(id: string, req: any): Promise<{
        id: string;
        userId: string;
        startAt: Date;
        endAt: Date;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
