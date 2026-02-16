import { DocumentBuilder } from "@nestjs/swagger";

export const swagConfig = new DocumentBuilder()
  .setTitle("Api Frota Conectada")
  .setDescription(`
    API que gerencia dados registrados pela frota de caminhões/ônibus via WEB/Mobile.
    
    ## 🔐 Autenticação
    Para acessar as rotas protegidas, utilize o token JWT obtido no endpoint \`/auth/login\`.
    
    ## 📱 Apps Conectados
    - Painel Web Admin
    - App Motorista (Mobile)
    - Central de Monitoramento
    
    ## 🚛 Funcionalidades
    - Rastreamento em tempo real
    - Gestão de veículos
    - Alertas de emergência
    - Chat integrado
    - Transmissão de vídeo
  `)
  .setVersion("1.0.0")
  .addBearerAuth(
    { 
      type: 'http', 
      scheme: 'bearer', 
      bearerFormat: 'JWT',
      description: 'Insira o token JWT obtido no login'
    },
    'access-token', // Nome do esquema
  )
  .addTag('Auth', 'Endpoints de autenticação')
  .addTag('Users', 'Gestão de usuários')
  .addTag('Companies', 'Gestão de empresas')
  .addTag('Vehicles', 'Gestão de veículos')
  .addTag('Tracking', 'Rastreamento em tempo real')
  .addTag('Alerts', 'Alertas e emergências')
  .addTag('Chat', 'Comunicação')
  .addTag('Video', 'Streaming de câmeras')
  .build();