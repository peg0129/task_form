# 公式 Node.js イメージ
FROM node:20-alpine

# 作業ディレクトリ
WORKDIR /app

# パッケージを先にコピーして install
COPY package.json package-lock.json* pnpm-lock.yaml* yarn.lock* ./

# 依存関係インストール
RUN npm install

# ソースコードコピー
COPY . .

# Next.js をビルド
RUN npm run build

# 環境変数（本番用）
ENV NODE_ENV production
ENV PORT 3000

# 起動コマンド
CMD ["npm", "run", "start"]

# ポート公開
EXPOSE 3000
