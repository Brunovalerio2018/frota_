import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DataSource } from 'typeorm';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import * as dotenv from 'dotenv';

// Carrega .env
dotenv.config();

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule);

    // ========================
    // VALIDAÇÃO GLOBAL
    // ========================
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );

    // ========================
    // CORS
    // ========================
    app.enableCors({
      origin: process.env.CORS_ORIGINS?.split(',') || [
        'http://localhost:3000',
        'http://localhost:3001',
        'http://localhost:3002',
      ],
      credentials: true,
    });


    

    // ========================
    // PREFIXO GLOBAL
    // ========================
    app.setGlobalPrefix('v1');

    // ========================
    // TESTE BANCO
    // ========================
    const dataSource = app.get(DataSource);
    if (dataSource.isInitialized) {
      console.log('✅ Banco PostgreSQL conectado');
    } else {
      console.warn('⚠️ Banco NÃO inicializado');
    }

    // ========================
    // SWAGGER
    // ========================
    const config = new DocumentBuilder()
      .setTitle('Frota Conectada API')
      .setDescription(`
        API para monitoramento de frotas em tempo real.
        
        ## Funcionalidades
        - 🚛 Gestão de veículos
        - 👤 Gestão de usuários
        - 🏢 Gestão de empresas
        - 📍 Rastreamento em tempo real
        - ⚠️ Alertas e emergências
        - 📹 Transmissão de vídeo
        - 💬 Chat integrado
        
        ## Autenticação
        Use o endpoint \`/auth/login\` para obter o token JWT.
      `)
      .setVersion('1.0.0')
      .addBearerAuth(
        {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          name: 'JWT',
          description: 'Insira o token JWT',
          in: 'header',
        },
        'JWT-auth',
      )
      .build();

    const document = SwaggerModule.createDocument(app, config);
    
    SwaggerModule.setup('api', app, document, {
      swaggerOptions: {
        persistAuthorization: true,
        tagsSorter: 'alpha',
        operationsSorter: 'alpha',
      },
    });

    const port = process.env.PORT || 3000;
    await app.listen(port);

    // ========================
    // INFO DO SERVIDOR
    // ========================
    console.log('\n' + '='.repeat(50));
    console.log('🚀 SERVIDOR INICIADO COM SUCESSO');
    console.log('='.repeat(50));
    console.log(`   📡 API:        http://localhost:${port}/v1`);
    console.log(`   📘 Swagger:    http://localhost:${port}/api`);
    console.log(`   🗄️  Banco:      ${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}`);
    console.log(`   🔧 Ambiente:   ${process.env.NODE_ENV || 'development'}`);
    console.log('='.repeat(50) + '\n');

  } catch (error) {
    console.error('\n❌ ERRO CRÍTICO AO INICIAR A APLICAÇÃO');
    console.error('='.repeat(50));
    console.error(error);
    console.error('='.repeat(50) + '\n');
    process.exit(1);
  }
}

bootstrap();