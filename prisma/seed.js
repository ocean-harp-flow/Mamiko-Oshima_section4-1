require('dotenv').config();
const { Pool } = require('pg');
const { PrismaPg } = require('@prisma/adapter-pg');
const { PrismaClient } = require('@prisma/client');

const connectionString = process.env.DATABASE_URL || "postgresql://user:password@localhost:5432/kakeibo_db?schema=public";
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  // 1. カテゴリの準備
  const categoryNames = ['食費', '日用品', '娯楽', '交通費', '住居費'];
  const categories = [];
  for (const name of categoryNames) {
    const cat = await prisma.category.upsert({
      where: { name },
      update: {},
      create: { name },
    });
    categories.push(cat);
  }

  // 2. 2025年の取引データ（ダミー）を作成
  const transactions = [];
  for (let month = 0; month < 12; month++) {
    for (let i = 0; i < 5; i++) {
      const randomCat = categories[Math.floor(Math.random() * categories.length)];
      const randomAmount = Math.floor(Math.random() * 10000) + 500; // 500〜10500円
      const randomDay = Math.floor(Math.random() * 28) + 1; // 1〜28日
      
      transactions.push({
        amount: randomAmount,
        description: `2025年${month + 1}月の出費`,
        categoryId: randomCat.id,
        date: new Date(2025, month, randomDay),
      });
    }
  }

  // 3. データベースに一括保存
  await prisma.transaction.createMany({
    data: transactions,
  });

  console.log('2025年のダミーデータ（60件）を投入したよ！');
}

main()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());