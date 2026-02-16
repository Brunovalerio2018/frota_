// app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { join } from 'path';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { CompaniesModule } from './companies/companies.module';
import { VehiclesModule } from './vehicles/vehicles.module';
import { TrackingModule } from './tracking/tracking.module';
import { ChatModule } from './chat/chat.module';
import { VideoModule } from './video/video.module';
import { AlertsModule } from './alerts/alerts.module';

@Module({
  imports: [
    // 🔥 .env global
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // 🔥 Banco PostgreSQL - Configuração CORRETA
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('HOST_BD'),
        port: configService.get('PORT_BD'),
        username: configService.get('USERNAME_BD'),
        password: configService.get('SENHA_BD'),
        database: configService.get('DATABASE_NAME'),
        entities: [join(__dirname, '/**/*.entity{.ts,.js}')],
        synchronize: false,
        logging: ['warn', 'error'],
        migrations: [join(__dirname, '/migrations/*{.ts,.js}')],
        autoLoadEntities: true,
      }),
    }),
    
    AuthModule,
    UsersModule,
    CompaniesModule,
    VehiclesModule,
    TrackingModule,
    ChatModule,
    VideoModule,
    AlertsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}