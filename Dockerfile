FROM node:22-alpine AS base

FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1

# Build-time public env vars (baked into the Next.js bundle)
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_GRAFANA_FARO_URL
ARG NEXT_PUBLIC_APP_VERSION
ARG NEXT_PUBLIC_DAILY_ENABLED
ARG NEXT_PUBLIC_ONLINE_PAYMENTS_ENABLED
ARG NEXT_PUBLIC_BILLING_WALLET_ENABLED
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_GRAFANA_FARO_URL=$NEXT_PUBLIC_GRAFANA_FARO_URL
ENV NEXT_PUBLIC_APP_VERSION=$NEXT_PUBLIC_APP_VERSION
ENV NEXT_PUBLIC_DAILY_ENABLED=$NEXT_PUBLIC_DAILY_ENABLED
ENV NEXT_PUBLIC_ONLINE_PAYMENTS_ENABLED=$NEXT_PUBLIC_ONLINE_PAYMENTS_ENABLED
ENV NEXT_PUBLIC_BILLING_WALLET_ENABLED=$NEXT_PUBLIC_BILLING_WALLET_ENABLED

RUN npm run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]
