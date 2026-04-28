import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface CreateExpenseDto {
  amount: number;
  date: string | Date;
  description?: string;
  categoryId: number;
}

@Injectable()
export class ExpensesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, dto: CreateExpenseDto) {
    try {
      if (!dto) {
        throw new BadRequestException('Expense payload is required');
      }

      const { amount, date, description, categoryId } = dto;

      if (!Number.isFinite(amount) || amount <= 0) {
        throw new BadRequestException('Amount must be a positive number');
      }

      if (!Number.isInteger(categoryId) || categoryId <= 0) {
        throw new BadRequestException('A valid categoryId is required');
      }

      const parsedDate = new Date(date);
      if (Number.isNaN(parsedDate.getTime())) {
        throw new BadRequestException('Date must be a valid ISO string or Date value');
      }

      const category = await this.prisma.category.findFirst({
        where: {
          id: categoryId,
          userId,
        },
        select: {
          id: true,
        },
      });

      if (!category) {
        throw new ForbiddenException('Category not found for this user');
      }

      return await this.prisma.expense.create({
        data: {
          amount,
          date: parsedDate,
          description: description?.trim() || null,
          categoryId,
          userId,
        },
        include: {
          category: true,
        },
      });
    } catch (error) {
      if (
        error instanceof BadRequestException ||
        error instanceof ForbiddenException ||
        error instanceof NotFoundException
      ) {
        throw error;
      }

      throw new InternalServerErrorException('Failed to create expense');
    }
  }

  async findAll(userId: number) {
    try {
      return await this.prisma.expense.findMany({
        where: {
          userId,
        },
        include: {
          category: true,
        },
        orderBy: {
          date: 'desc',
        },
      });
    } catch {
      throw new InternalServerErrorException('Failed to fetch expenses');
    }
  }

  async remove(id: number, userId: number) {
    try {
      const existingExpense = await this.prisma.expense.findFirst({
        where: {
          id,
          userId,
        },
        select: {
          id: true,
        },
      });

      if (!existingExpense) {
        throw new NotFoundException('Expense not found');
      }

      return await this.prisma.expense.delete({
        where: {
          id,
        },
      });
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new InternalServerErrorException('Failed to delete expense');
    }
  }
}
