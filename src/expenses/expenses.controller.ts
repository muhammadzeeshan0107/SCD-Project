import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Req,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { Request } from 'express';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateExpenseDto, ExpensesService } from './expenses.service';

interface JwtRequest extends Request {
  user?: {
    sub?: number | string;
    id?: number | string;
  };
}

@Controller('expenses')
@UseGuards(JwtAuthGuard)
export class ExpensesController {
  constructor(private readonly expensesService: ExpensesService) {}

  @Post()
  async create(@Req() req: JwtRequest, @Body() dto: CreateExpenseDto) {
    const userId = this.extractUserId(req);
    return this.expensesService.create(userId, dto);
  }

  @Get()
  async findAll(@Req() req: JwtRequest) {
    const userId = this.extractUserId(req);
    return this.expensesService.findAll(userId);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number, @Req() req: JwtRequest) {
    const userId = this.extractUserId(req);
    return this.expensesService.remove(id, userId);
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
