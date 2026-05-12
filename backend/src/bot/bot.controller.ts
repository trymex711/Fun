import { Controller, Post, Body, Logger, Param, ForbiddenException } from '@nestjs/common';
import { BotService } from './bot.service';

@Controller('bot')
export class BotController {
  private readonly logger = new Logger(BotController.name);

  constructor(private readonly botService: BotService) {}

  @Post('webhook/:token')
  async handleWebhook(@Param('token') token: string, @Body() update: any) {
    if (!process.env.VERCEL) {
      return { ok: false, message: 'Not in serverless mode' };
    }

    if (token !== process.env.TELEGRAM_BOT_TOKEN) {
      throw new ForbiddenException('Invalid token');
    }

    await this.botService.handleUpdate(update);
    return { ok: true };
  }
}
