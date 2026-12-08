# syntax=docker/dockerfile:1

# ---- Build stage -----------------------------------------------------------
FROM node:26-alpine@sha256:454d0b047f8c94058fee4e5c4c05c6ff84eb61989321c334cbb6f343f295a9eb AS build
WORKDIR /app

ENV CI=true

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .
# `_headers` is only meaningful for Netlify/Cloudflare Pages; nginx gets the
# same headers from docker/nginx.conf, so drop the file from the image.
RUN npm run build && rm -f dist/_headers

# ---- Runtime stage ---------------------------------------------------------
FROM nginxinc/nginx-unprivileged:1.30-alpine@sha256:f5116ed4606f3eb015dd4a8e28cb9b351476dc0ad4bc6e9f93b19cec130cdf03 AS runtime

LABEL org.opencontainers.image.title="SHITDEALER LAB" \
      org.opencontainers.image.description="Static landing page served by an unprivileged nginx" \
      org.opencontainers.image.licenses="UNLICENSED"

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD wget -qO- http://127.0.0.1:8080/healthz >/dev/null || exit 1
