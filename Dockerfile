# syntax=docker/dockerfile:1

ARG NODE_VERSION=22.15.0
FROM node:${NODE_VERSION}-alpine AS builder

WORKDIR /usr/src/app

# Устанавливаем зависимости (с dev)
COPY package*.json ./
RUN npm install

# Копируем исходники и собираем TypeScript в dist/
COPY . .
RUN npm run build


# ---- Production image ----
FROM node:${NODE_VERSION}-alpine AS runner

ENV NODE_ENV=production
WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci --omit=dev

COPY --from=builder /usr/src/app/dist ./dist

COPY --from=builder /usr/src/app/uploads ./uploads

USER node

EXPOSE 3000

CMD ["node", "dist/index.js"]
