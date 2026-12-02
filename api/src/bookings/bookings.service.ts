import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: CreateBookingDto) {
    const space = await this.prisma.space.findUnique({
      where: { id: dto.spaceId },
    });

    if (!space || !space.isActive) {
      throw new NotFoundException('Space not found or unavailable.');
    }

    if (dto.endTime <= dto.startTime) {
      throw new BadRequestException(
        'End time must be later than start time.',
      );
    }

    const bookingDate = new Date(${dto.date}T00:00:00.000Z);
    const startTime = new Date(${dto.date}T${dto.startTime}:00.000Z);
    const endTime = new Date(${dto.date}T${dto.endTime}:00.000Z);

    if (Number.isNaN(bookingDate.getTime())) {
      throw new BadRequestException('Invalid booking date.');
    }

    if (bookingDate < new Date(new Date().toISOString().slice(0, 10))) {
      throw new BadRequestException('Booking date cannot be in the past.');
    }

    return this.prisma.$transaction(async (tx) => {
      const conflictingBooking = await tx.booking.findFirst({
        where: {
          spaceId: dto.spaceId,
          bookingDate,
          status: 'CONFIRMED',
          startTime: {
            lt: endTime,
          },
          endTime: {
            gt: startTime,
          },
        },
      });

      if (conflictingBooking) {
        throw new ConflictException(
          'This space is already booked for the selected time.',
        );
      }

      return tx.booking.create({
        data: {
          userId,
          spaceId: dto.spaceId,
          bookingDate,
          startTime,
          endTime,
        },
        include: {
          space: true,
        },
      });
    });
  }

  async findAll() {
    return this.prisma.booking.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        space: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}