import { Router } from 'express';
import PJDAO from '../dao/PJDAO.js';

const router = Router();

router.get('/', async (req, res) => {
  const { nome } = req.query;
  const filter = nome ? { nome: new RegExp(nome, 'i') } : {};
  const items = await PJDAO.list(filter);
  res.json(items);
});

router.post('/', async (req, res) => {
  try {
    const item = await PJDAO.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const item = await PJDAO.update(req.params.id, req.body);
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  await PJDAO.remove(req.params.id);
  res.status(204).send();
});

export default router;