FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY prisma ./prisma
COPY tsconfig.json ./
COPY src ./src
# Switch to MySQL Prisma schema for production cloud/VPS deployment
RUN cp prisma/schema.mysql.prisma prisma/schema.prisma && ./node_modules/.bin/prisma generate && npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/dist ./dist
EXPOSE 4000
CMD ["sh", "-c", "./node_modules/.bin/prisma db push --skip-generate && node dist/scripts/seedProd.js && node dist/server.js"]
