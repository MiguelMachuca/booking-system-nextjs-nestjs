import { CreateReservationDto } from './dto/create-reservation.dto';
import { UpdateReservationDto } from './dto/update-reservation.dto';
import { PrismaService } from '../prisma.service';
import { EmailService } from '../email/email.service';
export declare class ReservationsService {
    private prisma;
    private emailService;
    constructor(prisma: PrismaService, emailService: EmailService);
    create(createReservationDto: CreateReservationDto): Promise<{
        id: string;
        userId: string;
        startAt: Date;
        endAt: Date;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findAll(): Promise<{
        id: string;
        userId: string;
        startAt: Date;
        endAt: Date;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findAllByUser(userId: string): Promise<{
        id: string;
        userId: string;
        startAt: Date;
        endAt: Date;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: number): string;
    update(id: number, updateReservationDto: UpdateReservationDto): string;
    remove(id: string, userId: string): Promise<{
        id: string;
        userId: string;
        startAt: Date;
        endAt: Date;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
