import { defineConfig } from '@prisma/config';

export default defineConfig({
  migrations: {
    // 新しいルール：ここにSeedingのコマンドを書きます！
    seed: 'node prisma/seed.js',
  },
  datasource: {
    url: "postgresql://user:password@localhost:5432/kakeibo_db?schema=public",
  },
});