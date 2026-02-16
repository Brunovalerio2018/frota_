import { Injectable, NestMiddleware, UnauthorizedException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class AuthTokenMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers['authorization'];
    console.log("🚀 ~ AuthTokenMiddleware ~ use ~ authHeader:", authHeader)

    if (!authHeader || !authHeader.startsWith('Bearer ' )) {
      throw new UnauthorizedException('Missing or invalid token');
    }

    const token = authHeader.split(' ')[1]; // Pega o token depois de "Bearer"
    
    // Aqui você pode armazenar o token na requisição para usá-lo em outros lugares
    req['token'] = token;
    
    next();
  }
}