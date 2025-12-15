import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get('status')
  getStatus(): Record<'ok', boolean> {
    return { ok: true };
  }
}
