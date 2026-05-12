import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { Telegraf, Context } from 'telegraf';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BotService implements OnModuleInit {
  private bot: Telegraf<Context>;
  private readonly logger = new Logger(BotService.name);

  constructor(private prisma: PrismaService) {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    if (token) {
      this.bot = new Telegraf(token);
    }
  }

  async onModuleInit() {
    if (!this.bot) {
      this.logger.warn('TELEGRAM_BOT_TOKEN not provided, bot disabled');
      return;
    }

    this.setupHandlers();

    if (process.env.VERCEL) {
      this.logger.log('Running on Vercel, skipping bot.launch()');
      return;
    }

    this.bot.launch().catch((err) => {
      this.logger.error('Failed to launch bot', err);
    });
  }

  private setupHandlers() {
    this.bot.start((ctx) => {
      ctx.reply('Welcome to our Ecommerce Store Bot! Use /link <email> to connect your account.');
    });

    this.bot.command('link', async (ctx) => {
      const parts = ctx.message.text.split(' ');
      if (parts.length !== 2) {
        return ctx.reply('Usage: /link <email>');
      }

      const email = parts[1];
      const user = await this.prisma.user.findUnique({ where: { email } });

      if (!user) {
        return ctx.reply('User not found.');
      }

      await this.prisma.user.update({
        where: { id: user.id },
        data: { telegramId: ctx.from.id.toString() },
      });

      ctx.reply('Account successfully linked!');
    });

    this.bot.command('status', async (ctx) => {
      const user = await this.prisma.user.findUnique({
        where: { telegramId: ctx.from.id.toString() },
        include: { orders: { orderBy: { createdAt: 'desc' }, take: 1 } },
      });

      if (!user || user.orders.length === 0) {
        return ctx.reply('No orders found.');
      }

      const lastOrder = user.orders[0];
      ctx.reply(`Your last order status: ${lastOrder.status}\nTotal: $${lastOrder.totalAmount}`);
    });

    this.bot.help((ctx) => {
      ctx.reply('Available commands:\n/start - Start the bot\n/link <email> - Link your website account\n/status - Check last order status');
    });
  }

  async handleUpdate(update: any) {
    if (!this.bot) return;
    await this.bot.handleUpdate(update);
  }

  async sendNotification(telegramId: string, message: string) {
    if (!this.bot) return;
    try {
      await this.bot.telegram.sendMessage(telegramId, message);
    } catch (error) {
      this.logger.error(`Failed to send notification to ${telegramId}`, error);
    }
  }
}
