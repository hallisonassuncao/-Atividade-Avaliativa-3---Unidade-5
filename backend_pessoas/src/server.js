// src/server.js
import express from 'express';
import cors from 'cors';

import pfRoutes from './routes/pfRoutes.js';
import pjRoutes from './routes/pjRoutes.js';

export function createServer() {
  const app = express();

  // Middlewares
  app.use(cors());
  app.use(express.json());

  // Healthcheck
  app.get('/', (req, res) => {
    res.json({ status: 'ok', message: 'API Pessoas (PF e PJ)' });
  });

  // Rotas principais
  app.use('/pf', pfRoutes);
  app.use('/pj', pjRoutes);

  // 404
  app.use((req, res) => {
    res.status(404).json({ error: 'Rota não encontrada' });
  });

  // Tratamento simples de erro (opcional)
  app.use((err, req, res, next) => {
    console.error('Erro:', err);
    res.status(500).json({ error: 'Erro interno do servidor' });
  });

  return app;
}