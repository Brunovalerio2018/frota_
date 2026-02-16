import { Router, Request, Response } from 'express';
import path from 'path';


const router = Router();

// Página de login
router.get('/', (req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, '../../views/login.html'));
});

router.get('/login', (req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, '../../views/login.html'));
});

// Logout
router.get('/logout', (req: Request, res: Response) => {
  res.redirect('/login');
});

// API de login (para o frontend)
router.post('/api/auth/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: 'Email e senha obrigatórios' });
    }

    // Chamar a API do backend
    const response = await fetch(`${process.env.API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    res.json(data);
  } catch (error) {
    console.error('Erro no login:', error);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

export default router;