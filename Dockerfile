# --------- builder ---------
FROM node:20-alpine AS builder
WORKDIR /app

# pnpm
RUN corepack enable && corepack prepare pnpm@9.12.0 --activate

# только манифесты (кеш зависимостей)
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# конфиги и исходники
COPY nest-cli.json ./
COPY tsconfig*.json ./
COPY drizzle.config.ts ./
COPY src ./src

# билд NestJS
RUN pnpm build

# оставить только прод-зависимости
RUN pnpm prune --prod

# --------- runtime ---------
FROM node:20-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

# прод-зависимости и сборка
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist

EXPOSE 3000
CMD ["node", "dist/src/main.js"]
