import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = Number(process.env.PORT || 3000);

// Health
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

// Auth stubs
app.post('/api/auth/register', (req: Request, res: Response) => {
  // Espera: { telefono }
  const { telefono } = req.body as { telefono?: string };
  if (!telefono) return res.status(400).json({ error: 'telefono requerido' });
  // Generar OTP simulado
  console.log('Register:', telefono);
  res.json({ message: 'OTP enviado (simulado)' });
});

app.post('/api/auth/verify-otp', (req: Request, res: Response) => {
  // Espera: { telefono, otp }
  const { telefono, otp } = req.body as { telefono?: string; otp?: string };
  if (!telefono || !otp) return res.status(400).json({ error: 'telefono y otp requeridos' });
  // Simular verificación
  res.json({ token: 'ACCESS_TOKEN_SIMULADO', refreshToken: 'REFRESH_TOKEN_SIMULADO' });
});

app.post('/api/auth/login', (req: Request, res: Response) => {
  const { telefono } = req.body as { telefono?: string };
  if (!telefono) return res.status(400).json({ error: 'telefono requerido' });
  res.json({ token: 'ACCESS_TOKEN_SIMULADO', refreshToken: 'REFRESH_TOKEN_SIMULADO' });
});

app.post('/api/auth/refresh', (req: Request, res: Response) => {
  const { refreshToken } = req.body as { refreshToken?: string };
  if (!refreshToken) return res.status(400).json({ error: 'refreshToken requerido' });
  res.json({ token: 'ACCESS_TOKEN_NUEVO_SIMULADO' });
});

// Products search stub
app.get('/api/products/search', (req: Request, res: Response) => {
  const q = String(req.query.q || 'papa');
  const sample = [
    { id: '1', nombre: 'Papa', categoria: 'Verdura', unidad: 'kg' },
    { id: '2', nombre: 'Arroz', categoria: 'Cereal', unidad: 'kg' }
  ];
  res.json({ q, results: sample });
});

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
