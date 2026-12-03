# =========================================================================
# Unified Dockerfile for GyaanLab Medical Learning Platform (Render Free Tier)
# Runs both Next.js Frontend and FastAPI Backend within a single Web Service
# =========================================================================

# Stage 1: Build Next.js standalone application
FROM node:22-alpine AS frontend-builder
WORKDIR /app/frontend

COPY frontend/package*.json ./
COPY frontend/scripts/ ./scripts/
RUN npm ci

COPY frontend/ ./
ARG NEXT_PUBLIC_API_URL=/api/v1
ARG NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyDummyKeyForStaticPrerenderingBuild123
ARG NEXT_PUBLIC_FIREBASE_PROJECT_ID=medimage-build
ARG NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=""
ARG NEXT_PUBLIC_UPSTASH_REDIS_REST_URL=""
ARG NEXT_PUBLIC_UPSTASH_REDIS_REST_TOKEN=""
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_FIREBASE_API_KEY=$NEXT_PUBLIC_FIREBASE_API_KEY
ENV NEXT_PUBLIC_FIREBASE_PROJECT_ID=$NEXT_PUBLIC_FIREBASE_PROJECT_ID
ENV NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=$NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
ENV NEXT_PUBLIC_UPSTASH_REDIS_REST_URL=$NEXT_PUBLIC_UPSTASH_REDIS_REST_URL
ENV NEXT_PUBLIC_UPSTASH_REDIS_REST_TOKEN=$NEXT_PUBLIC_UPSTASH_REDIS_REST_TOKEN
RUN npm run build

# Stage 2: Unified Python 3.11 + Node.js 22 Runner
FROM python:3.11-slim

# Install system dependencies & Node.js runtime
RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    ca-certificates \
    libgl1 \
    libglib2.0-0 \
    && curl -fsSL https://deb.nodesource.com/setup_22.x | bash - \
    && apt-get install -y --no-install-recommends nodejs \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# 1. Install Backend Python requirements
COPY backend/requirements.txt ./backend/
RUN pip install --no-cache-dir -r ./backend/requirements.txt

COPY backend/ ./backend/

# 2. Copy compiled standalone Next.js frontend
COPY --from=frontend-builder /app/frontend/.next/standalone ./frontend/
COPY --from=frontend-builder /app/frontend/.next/static ./frontend/.next/static
COPY --from=frontend-builder /app/frontend/public ./frontend/public

# 3. Copy startup scripts
COPY start.sh /app/start.sh
COPY start-platform.js /app/start-platform.js
COPY package.json /app/package.json
RUN sed -i 's/\r$//' /app/start.sh && chmod +x /app/start.sh

ENV PORT=10000
ENV NODE_ENV=production
ENV PYTHONUNBUFFERED=1

EXPOSE 10000

CMD ["/app/start.sh"]
