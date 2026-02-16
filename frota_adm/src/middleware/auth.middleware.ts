import { Request, Response, NextFunction } from 'express';

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  // Rotas públicas
  const publicRoutes = ['/login', '/css', '/js', '/api/auth/login'];
  
  if (publicRoutes.some(route => req.path.startsWith(route))) {
    return next();
  }

  try {
    // Pegar token do header ou cookie
    const token = req.headers.authorization?.replace('Bearer ', '') || 
                  req.cookies?.token;

    if (!token) {
      // Se for requisição de página, redirecionar
      if (req.accepts('html')) {
        return res.redirect('/login');
      }
      // Se for API, retornar 401
      return res.status(401).json({ error: 'Não autorizado' });
    }

    // Verificar token com a API
    const response = await fetch(`${process.env.API_URL}/auth/profile`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    if (!response.ok) {
      throw new Error('Token inválido');
    }

    const user = await response.json();
    
    // Adicionar user e token ao request
    (req as any).user = user;
    (req as any).token = token;

    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    
    if (req.accepts('html')) {
      res.redirect('/login');
    } else {
      res.status(401).json({ error: 'Não autorizado' });
    }
  }
};