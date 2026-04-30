import express from 'express';
import cors from 'cors';
import transactionRouter from './router/transactions';
import categoryRouter from './router/categories';

const app = express();

// ミドルウェアの設定
app.use(cors());
app.use(express.json());

// ルーティングの設定
app.use('/transactions', transactionRouter);
app.use('/categories', categoryRouter);

// サーバー起動
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});