# ShopDemo を Cloud Run で動かすためのイメージ。
# データはブラウザ内のストアに持つので（src/lib/local 参照）、
# Supabase の接続情報は一切渡さない。src/lib/supabase.ts の
# プレースホルダ（https://placeholder.supabase.co）が使われ、
# そこへの通信は src/lib/local/backend.ts がブラウザ内で受け止める。

FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
# standalone 出力は server.js と最小限の node_modules だけを含む
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
ENV PORT=8080
ENV HOSTNAME=0.0.0.0
EXPOSE 8080
CMD ["node", "server.js"]
