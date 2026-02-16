import { DataSource } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { join } from 'path';

export const dbProviders = [
  {
    provide: 'DATABASE_CONNECTION',
    useFactory: async (configService: ConfigService): Promise<DataSource> => {
      try {
        const dataSource = new DataSource({
          type: 'postgres',
          host: configService.get('HOST_BD'),
          port: configService.get('PORT_BD'),
          username: configService.get('USERNAME_BD'),
          password: configService.get('SENHA_BD'),
          database: configService.get('DATABASE_NAME'),
          entities: [join(__dirname, '/../**/*.entity{.ts,.js}')],
          synchronize: false,
          logging: ['warn', 'error'],
        });
        
        await dataSource.initialize();
        console.log('✅ Banco conectado com sucesso');
        return dataSource;
      } catch (err) {
        console.error('❌ Falha ao conectar com o banco:', err);
        throw err;
      }
    },
    inject: [ConfigService],
  },
];