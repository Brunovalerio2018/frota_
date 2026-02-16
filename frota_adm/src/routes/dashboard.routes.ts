import { Router, Request, Response } from 'express';
import path from 'path';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

// Aplicar middleware de autenticação em todas as rotas
router.use(authMiddleware);

// Dashboard
router.get('/', (req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, '../../views/dashboard.html'));
});

// API para dados do dashboard
router.get('/api/stats', async (req: Request, res: Response) => {
  try {
    const token = (req as any).token;
    
    const response = await fetch(`${process.env.API_URL}/dashboard/stats`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar estatísticas' });
  }
});

export default router;