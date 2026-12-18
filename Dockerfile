# syntax=docker/dockerfile:1

# --- Stage 1: Builder (install deterministic production dependencies) ---
FROM node:20.11.1-alpine AS builder
WORKDIR /app

# Copy manifest and lockfile first to optimize Docker layer caching
COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

# Copy application source
COPY index.js ./

# --- Stage 2: Production Runtime ---
FROM node:20.11.1-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

RUN addgroup -S appgroup && adduser -S appuser -G appgroup

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/index.js ./

USER appuser
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://localhost:3000/health || exit 1

CMD ["node", "index.js"]
