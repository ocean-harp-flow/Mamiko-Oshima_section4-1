import { Router } from 'express';
import { prisma } from '../utils/prisma';

const router = Router();

// 取得 (GET)
router.get('/', async (req, res) => {
  try {
    const transactions = await prisma.transaction.findMany({
      include: { category: true }, // カテゴリ情報も結合して取得
      orderBy: { date: 'desc' },   // 日付の降順
    });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
});

// 作成 (POST)
router.post('/', async (req, res) => {
  const { amount, description, categoryId, date } = req.body;
  try {
    const transaction = await prisma.transaction.create({
      data: {
        amount: Number(amount),
        description,
        categoryId: Number(categoryId),
        date: new Date(date),
      },
    });
    res.json(transaction);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create transaction' });
  }
});

// 削除 (DELETE)
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.transaction.delete({
      where: { id: Number(id) },
    });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete transaction' });
  }
});

export default router;