# ベースとなる環境（Node.js）を指定
FROM node:20-alpine

# コンテナ内での作業ディレクトリを指定
WORKDIR /app

# パッケージ情報を先にコピーしてインストール（キャッシュを利用して高速化するため）
COPY package*.json ./
RUN npm install

# 残りのファイルをすべてコピー
COPY . .

# アプリ用の4000番ポートと、デバッグ用の9229番ポートを開ける
EXPOSE 4000 9229

# コンテナ起動時に実行するコマンド（後でpackage.jsonに追記します）
CMD ["npm", "run", "debug"]