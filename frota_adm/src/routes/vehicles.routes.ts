import { Router, Request, Response } from 'express';
import path from 'path';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

router.use(authMiddleware);

// Página de veículos
router.get('/', (req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, '../../views/veiculos.html'));
});

// API - Listar veículos
router.get('/api', async (req: Request, res: Response) => {
  try {
    const token = (req as any).token;
    const { status, companyId } = req.query;

    const url = new URL(`${process.env.API_URL}/vehicles`);
    if (status) url.searchParams.append('status', status as string);
    if (companyId) url.searchParams.append('companyId', companyId as string);

    const response = await fetch(url.toString(), {
      headers: { Authorization: `Bearer ${token}` }
    });

    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar veículos' });
  }
});

// API - Criar veículo
router.post('/api', async (req: Request, res: Response) => {
  try {
    const token = (req as any).token;

    const response = await fetch(`${process.env.API_URL}/vehicles`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(req.body)
    });

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao criar veículo' });
  }
});

// API - Atualizar veículo
router.put('/api/:id', async (req: Request, res: Response) => {
  try {
    const token = (req as any).token;
    const { id } = req.params;

    const response = await fetch(`${process.env.API_URL}/vehicles/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(req.body)
    });

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao atualizar veículo' });
  }
});

// API - Deletar veículo
router.delete('/api/:id', async (req: Request, res: Response) => {
  try {
    const token = (req as any).token;
    const { id } = req.params;

    const response = await fetch(`${process.env.API_URL}/vehicles/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });

    if (response.status === 204) {
      return res.status(204).send();
    }

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao deletar veículo' });
  }
});

export default router;