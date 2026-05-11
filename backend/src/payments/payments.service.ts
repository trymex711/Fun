import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PaymentStatus, OrderStatus } from '@prisma/client';
import axios from 'axios';
import { BotService } from '../bot/bot.service';

@Injectable()
export class PaymentsService {
  private readonly apiUrl = 'https://api.nowpayments.io/v1';
  private readonly apiKey = process.env.NOWPAYMENTS_API_KEY;

  constructor(
    private prisma: PrismaService,
    private botService: BotService,
  ) {}

  async createPayment(orderId: string) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: { user: true },
    });

    if (!order) {
      throw new Error('Order not found');
    }

    try {
      const response = await axios.post(
        `${this.apiUrl}/payment`,
        {
          price_amount: Number(order.totalAmount),
          price_currency: 'usd',
          pay_currency: 'btc',
          order_id: order.id,
          order_description: `Order #${order.id}`,
          ipn_callback_url: process.env.NOWPAYMENTS_WEBHOOK_URL,
        },
        {
          headers: {
            'x-api-key': this.apiKey,
          },
        },
      );

      const payment = await this.prisma.payment.create({
        data: {
          orderId: order.id,
          externalId: response.data.payment_id.toString(),
          amount: order.totalAmount,
          currency: 'USD',
          status: PaymentStatus.PENDING,
          paymentUrl: response.data.invoice_url || `https://nowpayments.io/payment/?iid=${response.data.payment_id}`,
        },
      });

      return payment;
    } catch (error) {
      console.error('NOWPayments error:', error.response?.data || error.message);
      throw new InternalServerErrorException('Failed to create payment invoice');
    }
  }

  async handleWebhook(data: any) {
    const { order_id, payment_status, payment_id } = data;

    const statusMap: Record<string, PaymentStatus> = {
      waiting: PaymentStatus.WAITING,
      confirming: PaymentStatus.CONFIRMING,
      confirmed: PaymentStatus.CONFIRMED,
      finished: PaymentStatus.FINISHED,
      failed: PaymentStatus.FAILED,
      expired: PaymentStatus.EXPIRED,
    };

    const newStatus = statusMap[payment_status] || PaymentStatus.PENDING;

    const payment = await this.prisma.payment.update({
      where: { externalId: payment_id.toString() },
      data: {
        status: newStatus,
        webhookData: data,
      },
      include: { order: { include: { user: true } } },
    });

    if (newStatus === PaymentStatus.FINISHED || newStatus === PaymentStatus.CONFIRMED) {
      const updatedOrder = await this.prisma.order.update({
        where: { id: order_id },
        data: { status: OrderStatus.PAID },
        include: { user: true },
      });

      if (updatedOrder.user.telegramId) {
        await this.botService.sendNotification(
          updatedOrder.user.telegramId,
          `✅ Your payment for order #${updatedOrder.id} has been confirmed!`,
        );
      }
    }

    return { success: true };
  }

  async getPaymentStatus(orderId: string) {
    return this.prisma.payment.findUnique({
      where: { orderId },
    });
  }
}
