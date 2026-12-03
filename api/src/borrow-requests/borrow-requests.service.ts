import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto.js';
import { BorrowStatus } from '@prisma/client';
import { calculateFine } from './fine-calculator.js';

const BORROWING_PERIOD_DAYS = 14;
const FINE_RATE_PER_DAY = 50;

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: CreateBorrowRequestDto) {
    const books = await this.prisma.book.findMany({
      where: {
        id: { in: dto.bookIds },
      },
    });

    if (books.length !== new Set(dto.bookIds).size) {
      throw new NotFoundException('One or more books were not found.');
    }

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + BORROWING_PERIOD_DAYS);

    return this.prisma.$transaction(
      dto.bookIds.map((bookId) =>
        this.prisma.borrowRequest.create({
          data: {
            userId,
            bookId,
            dueDate,
          },
          include: {
            book: true,
          },
        }),
      ),
    );
  }

  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        book: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async updateStatus(id: string, status: BorrowStatus) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!request) {
      throw new NotFoundException('Borrow request not found.');
    }

    const returnDate =
      status === BorrowStatus.RETURNED
        ? new Date()
        : undefined;

    const fineAmount =
      returnDate
        ? calculateFine(
            request.dueDate,
            returnDate,
            FINE_RATE_PER_DAY,
          )
        : request.fineAmount;

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status,
        returnedAt: returnDate ?? request.returnedAt,
        fineAmount,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        book: true,
      },
    });
  }
}