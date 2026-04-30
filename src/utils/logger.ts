// src/utils/logger.ts
import dotenv from 'dotenv';
dotenv.config(); // .envファイルを読み込む

// 環境変数からログレベルを取得（設定がない場合はデフォルトで 'info'）
const currentLevel = process.env.LOG_LEVEL || 'info';

// ログレベルの優先度を定義（数字が小さいほど詳細に出す）
const levels = {
  debug: 1,
  info:  2,
  error: 3,
};

const levelNumber = levels[currentLevel as keyof typeof levels] || 2;

export const logger = {
  debug: (msg: string) => {
    if (levelNumber <= levels.debug) console.log(`[DEBUG] ${new Date().toISOString()} - ${msg}`);
  },
  info: (msg: string) => {
    if (levelNumber <= levels.info) console.log(`[INFO]  ${new Date().toISOString()} - ${msg}`);
  },
  error: (msg: string) => {
    if (levelNumber <= levels.error) console.error(`[ERROR] ${new Date().toISOString()} - ${msg}`);
  }
};