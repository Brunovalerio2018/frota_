import { Controller, Get } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Controller()
export class AppController {
  constructor(private dataSource: DataSource) {}

  @Get('health')
  health() {
    return {
      status: 'ok',
      database: this.dataSource.isInitialized ? 'Connectado' : 'Disconnectado',
      timestamp: new Date(),
    };
  }
}
