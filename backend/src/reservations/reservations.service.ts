import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { UpdateReservationDto } from './dto/update-reservation.dto';
import { PrismaService } from '../prisma.service';
import { Prisma } from '@prisma/client';
import { EmailService } from '../email/email.service';

@Injectable()
export class ReservationsService {
  constructor(
    private prisma: PrismaService,
    private emailService: EmailService,
  ) { }

  async create(createReservationDto: CreateReservationDto) {
    // ... existing create logic ... (lines 16-86 kept, fixing the method signature and body)
    const { startAt, endAt, userId } = createReservationDto;
    const start = new Date(startAt);
    const end = new Date(endAt);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      throw new BadRequestException('Invalid date format');
    }

    if (start >= end) {
      throw new BadRequestException('Start time must be before end time');
    }

    try {
      const reservation = await this.prisma.$transaction(async (tx) => {
        const dayOfWeek = start.getDay();
        const schedule = await tx.schedule.findFirst({ where: { dayOfWeek } });

        if (schedule) {
          const startMin = start.getHours() * 60 + start.getMinutes();
          const endMin = end.getHours() * 60 + end.getMinutes();
          if (startMin < schedule.startTime || endMin > schedule.endTime) {
            throw new BadRequestException('Booking time is outside working hours.');
          }
        }

        const conflicting = await tx.reservation.findFirst({
          where: {
            AND: [{ startAt: { lt: end } }, { endAt: { gt: start } }],
          },
        });

        if (conflicting) {
          throw new ConflictException('Reservation conflict: The selected time slot is already booked.');
        }

        return await tx.reservation.create({
          data: { startAt: start, endAt: end, userId: userId || 'anonymous' },
        });
      }, { isolationLevel: Prisma.TransactionIsolationLevel.Serializable, timeout: 10000 });

      if (userId && userId !== 'anonymous') {
        const user = await this.prisma.user.findUnique({ where: { id: userId } });
        if (user) {
          this.emailService.sendConfirmation(user.email, {
            date: start,
            startAt: start.toLocaleTimeString(),
            endAt: end.toLocaleTimeString(),
          });
        }
      }

      return reservation;
    } catch (error) {
      if (error instanceof BadRequestException || error instanceof ConflictException) throw error;
      throw new BadRequestException('Booking failed due to conflict or system error.');
    }
  }

  async findAll() {
    return this.prisma.reservation.findMany();
  }

  async findAllByUser(userId: string) {
    return this.prisma.reservation.findMany({
      where: { userId },
      orderBy: { startAt: 'asc' },
    });
  }

  findOne(id: number) {
    return `This action returns a #${id} reservation`;
  }

  update(id: number, updateReservationDto: UpdateReservationDto) {
    return `This action updates a #${id} reservation`;
  }

  async remove(id: string, userId: string) {
    const reservation = await this.prisma.reservation.findUnique({
      where: { id },
      include: { user: true }
    });

    if (!reservation) throw new BadRequestException('Reservation not found');
    if (reservation.userId !== userId) throw new BadRequestException('You can only cancel your own reservations');

    const deleted = await this.prisma.reservation.delete({ where: { id } });

    if (reservation.user) {
      this.emailService.sendCancellation(reservation.user.email, { date: reservation.startAt });
    }

    return deleted;
  }
}
