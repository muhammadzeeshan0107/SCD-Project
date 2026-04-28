import { HttpException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface CategorySpendingRecord {
  categoryId: number;
  name: string;
  color: string;
  totalAmount: number;
}

@Injectable()
export class AnalyticsService {
  constructor(private readonly prisma: PrismaService) {}

  async getSpendingByCategory(userId: number): Promise<CategorySpendingRecord[]> {
    try {
      const groupedExpenses = await this.prisma.expense.groupBy({
        by: ['categoryId'],
        where: {
          userId,
        },
        _sum: {
          amount: true,
        },
      });

      if (groupedExpenses.length === 0) {
        return [];
      }

      const categoryIds = groupedExpenses.map((item) => item.categoryId);

      const categories = await this.prisma.category.findMany({
        where: {
          id: {
            in: categoryIds,
          },
          userId,
        },
        select: {
          id: true,
          name: true,
          color: true,
        },
      });

      const categoryById = new Map(categories.map((category) => [category.id, category]));

      return groupedExpenses.map((item) => {
        const matchedCategory = categoryById.get(item.categoryId);

        return {
          categoryId: item.categoryId,
          name: matchedCategory?.name ?? 'Uncategorized',
          color: matchedCategory?.color ?? '#64748b',
          totalAmount: item._sum.amount ?? 0,
        };
      });
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }

      throw new InternalServerErrorException('Failed to compute spending analytics by category');
    }
  }
}
