import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class CorsMiddleware implements NestMiddleware {
  constructor(private configService: ConfigService) {}

  use(req: Request, res: Response, next: NextFunction) {
    // 🔥 Carrega origens do .env
    const envOrigins = this.configService.get('CORS_ORIGINS', '');
    const defaultOrigins = [
      'http://localhost:3000',
      'http://localhost:3001',
      'http://localhost:3002',
      'http://localhost:3333',
      'http://localhost:3335',
      'http://localhost:5173',
      'http://10.0.0.148:3000',
      'http://10.0.0.148:3335',
      'http://10.0.0.148:5173',
      'http://172.30.151.88:3000',
      'http://172.30.151.88:3335',
      'http://172.30.151.88:5173',
    ];

    // Combina origens do .env com as padrão
    const allowedOrigins = [
      ...defaultOrigins,
      ...envOrigins.split(',').filter(Boolean),
    ];

    const origin = req.headers.origin;
    const isDevelopment = this.configService.get('NODE_ENV') === 'development';
    const isMobileApp = req.headers['x-app-origin'] === 'conectaif-mobile-app';
    
    // ✅ Lista de métodos permitidos
    const allowedMethods = [
      'GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'
    ];
    
    // ✅ Lista de headers permitidos
    const allowedHeaders = [
      'Origin', 'X-Requested-With', 'Content-Type', 
      'Accept', 'Authorization', 'X-App-Origin',
      'Cache-Control', 'Pragma'
    ];

    // ✅ VERIFICAR PERMISSÃO
    const isAllowed = 
      (origin && allowedOrigins.includes(origin)) ||
      isMobileApp ||
      isDevelopment;

    if (isAllowed) {
      // 🔥 Headers CORS
      const allowOrigin = origin || (isDevelopment ? '*' : '');
      
      if (allowOrigin) {
        res.header('Access-Control-Allow-Origin', allowOrigin);
      }
      
      res.header('Access-Control-Allow-Credentials', 'true');
      res.header('Access-Control-Allow-Methods', allowedMethods.join(','));
      res.header('Access-Control-Allow-Headers', allowedHeaders.join(','));
      res.header('Access-Control-Expose-Headers', 'Content-Disposition, X-Total-Count');
      res.header('Access-Control-Max-Age', '86400'); // 24 horas

      // 📝 Log em desenvolvimento
      if (isDevelopment) {
        console.log(`🌐 CORS: ${req.method} ${req.path} - Origin: ${origin || 'none'}`);
      }

      // 🔥 OPTIONS Preflight
      if (req.method === 'OPTIONS') {
        return res.sendStatus(204);
      }

      next();
    } else {
      // ❌ Acesso negado
      console.warn(`🚫 CORS bloqueado: ${origin || 'sem origem'} - ${req.path}`);
      
      res.status(403).json({
        statusCode: 403,
        message: 'CORS not allowed',
        error: 'Forbidden',
        timestamp: new Date().toISOString(),
        path: req.path,
        origin: origin || 'unknown'
      });
    }
  }
}