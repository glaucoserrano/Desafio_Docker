# Etapa 1 - Build
FROM node:20-alpine AS builder
WORKDIR /app
COPY src/package*.json ./
RUN npm install --only=production
COPY src .

# Etapa 2 - Runtime
FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app .
CMD ["npm", "start"]
