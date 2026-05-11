import { Controller, Post, Body, Get, Param, UseGuards, Request } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('create/:orderId')
  @UseGuards(JwtAuthGuard)
  create(@Param('orderId') orderId: string) {
    return this.paymentsService.createPayment(orderId);
  }

  @Post('webhook')
  handleWebhook(@Body() data: any) {
    return this.paymentsService.handleWebhook(data);
  }

  @Get('status/:orderId')
  @UseGuards(JwtAuthGuard)
  getStatus(@Param('orderId') orderId: string) {
    return this.paymentsService.getPaymentStatus(orderId);
  }
}
