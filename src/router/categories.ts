import { Router } from 'express';
import { prisma } from '../utils/prisma';

const router = Router();

// カテゴリ一覧の取得 (GET)
router.get('/', async (req, res) => {
  try {
    const categories = await prisma.category.findMany();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

export default router;