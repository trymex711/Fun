import { Controller, Get, Post, Body, Param, UseGuards, Request } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@Controller('orders')
@UseGuards(JwtAuthGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  create(@Request() req: any, @Body('items') items: { productId: string; quantity: number }[]) {
    return this.ordersService.create(req.user.userId, items);
  }

  @Get()
  findAll(@Request() req: any) {
    if (req.user.role === Role.ADMIN) {
      return this.ordersService.findAll();
    }
    return this.ordersService.findAll(req.user.userId);
  }

  @Get(':id')
  findOne(@Request() req: any, @Param('id') id: string) {
    if (req.user.role === Role.ADMIN) {
      return this.ordersService.findOne(id);
    }
    return this.ordersService.findOne(id, req.user.userId);
  }
}
