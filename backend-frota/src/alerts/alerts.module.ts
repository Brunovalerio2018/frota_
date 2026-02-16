import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AlertsService } from './alerts.service';
import { AlertsController } from './alerts.controller'; // ✅ Importe o CONTROLLER corrigido
import { Alert } from './entities/alert.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Alert]),
  ],
  controllers: [AlertsController], // ✅ Agora é um Controller válido
  providers: [AlertsService],
  exports: [AlertsService],
})
export class AlertsModule {}