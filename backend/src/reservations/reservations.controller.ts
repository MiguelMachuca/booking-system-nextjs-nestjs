import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { ReservationsService } from './reservations.service';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { UpdateReservationDto } from './dto/update-reservation.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('reservations')
export class ReservationsController {
  constructor(private readonly reservationsService: ReservationsService) { }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() createReservationDto: CreateReservationDto, @Request() req: any) {
    // Overwrite userId with the one from the token
    const userId = req.user.userId;
    return this.reservationsService.create({ ...createReservationDto, userId });
  }

  @UseGuards(JwtAuthGuard)
  @Get('my')
  findAllMine(@Request() req: any) {
    return this.reservationsService.findAllByUser(req.user.userId);
  }

  @Get()
  findAll() {
    return this.reservationsService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string, @Request() req: any) {
    return this.reservationsService.remove(id, req.user.userId);
  }
}
