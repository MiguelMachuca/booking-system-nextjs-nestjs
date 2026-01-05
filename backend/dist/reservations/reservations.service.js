"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReservationsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma.service");
const client_1 = require("@prisma/client");
const email_service_1 = require("../email/email.service");
let ReservationsService = class ReservationsService {
    prisma;
    emailService;
    constructor(prisma, emailService) {
        this.prisma = prisma;
        this.emailService = emailService;
    }
    async create(createReservationDto) {
        const { startAt, endAt, userId } = createReservationDto;
        const start = new Date(startAt);
        const end = new Date(endAt);
        if (isNaN(start.getTime()) || isNaN(end.getTime())) {
            throw new common_1.BadRequestException('Invalid date format');
        }
        if (start >= end) {
            throw new common_1.BadRequestException('Start time must be before end time');
        }
        try {
            const reservation = await this.prisma.$transaction(async (tx) => {
                const dayOfWeek = start.getDay();
                const schedule = await tx.schedule.findFirst({ where: { dayOfWeek } });
                if (schedule) {
                    const startMin = start.getHours() * 60 + start.getMinutes();
                    const endMin = end.getHours() * 60 + end.getMinutes();
                    if (startMin < schedule.startTime || endMin > schedule.endTime) {
                        throw new common_1.BadRequestException('Booking time is outside working hours.');
                    }
                }
                const conflicting = await tx.reservation.findFirst({
                    where: {
                        AND: [{ startAt: { lt: end } }, { endAt: { gt: start } }],
                    },
                });
                if (conflicting) {
                    throw new common_1.ConflictException('Reservation conflict: The selected time slot is already booked.');
                }
                return await tx.reservation.create({
                    data: { startAt: start, endAt: end, userId: userId || 'anonymous' },
                });
            }, { isolationLevel: client_1.Prisma.TransactionIsolationLevel.Serializable, timeout: 10000 });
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
        }
        catch (error) {
            if (error instanceof common_1.BadRequestException || error instanceof common_1.ConflictException)
                throw error;
            throw new common_1.BadRequestException('Booking failed due to conflict or system error.');
        }
    }
    async findAll() {
        return this.prisma.reservation.findMany();
    }
    async findAllByUser(userId) {
        return this.prisma.reservation.findMany({
            where: { userId },
            orderBy: { startAt: 'asc' },
        });
    }
    findOne(id) {
        return `This action returns a #${id} reservation`;
    }
    update(id, updateReservationDto) {
        return `This action updates a #${id} reservation`;
    }
    async remove(id, userId) {
        const reservation = await this.prisma.reservation.findUnique({
            where: { id },
            include: { user: true }
        });
        if (!reservation)
            throw new common_1.BadRequestException('Reservation not found');
        if (reservation.userId !== userId)
            throw new common_1.BadRequestException('You can only cancel your own reservations');
        const deleted = await this.prisma.reservation.delete({ where: { id } });
        if (reservation.user) {
            this.emailService.sendCancellation(reservation.user.email, { date: reservation.startAt });
        }
        return deleted;
    }
};
exports.ReservationsService = ReservationsService;
exports.ReservationsService = ReservationsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        email_service_1.EmailService])
], ReservationsService);
//# sourceMappingURL=reservations.service.js.map