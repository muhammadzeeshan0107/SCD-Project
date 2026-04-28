import { Controller, Get, Req, UnauthorizedException, UseGuards } from '@nestjs/common';
import { Request } from 'express';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AnalyticsService } from './analytics.service';

interface JwtRequest extends Request {
  user?: {
    sub?: number | string;
    id?: number | string;
  };
}

@Controller('analytics')
@UseGuards(JwtAuthGuard)
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('category-spending')
  async getCategorySpending(@Req() req: JwtRequest) {
    const userId = this.extractUserId(req);
    return this.analyticsService.getSpendingByCategory(userId);
  }

  private extractUserId(req: JwtRequest): number {
    const rawUserId = req.user?.sub ?? req.user?.id;

    if (rawUserId === undefined || rawUserId === null) {
      throw new UnauthorizedException('Authenticated user id is missing from token payload');
    }

    const userId = Number(rawUserId);
    if (!Number.isInteger(userId) || userId <= 0) {
      throw new UnauthorizedException('Invalid authenticated user id');
    }

    return userId;
  }
}
