#!/usr/bin/env bash
set -euo pipefail

# One-command deploy script for Ubuntu 22.04/24.04 VPS (Tenten Cloud VPS / Vultr / DigitalOcean)
echo "=== ThiepCuoiPro VPS Deploy ==="

if ! command -v docker >/dev/null 2>&1; then
  echo "Installing Docker & Docker Compose..."
  curl -fsSL https://get.docker.com | sh
  sudo systemctl enable --now docker
fi

if [ ! -f ".env" ]; then
  echo "Creating .env from .env.production.example — PLEASE EDIT SECRETS FIRST!"
  cp .env.production.example .env
  echo "Edit .env now (nano .env), then re-run: bash deploy/deploy-vps.sh"
  exit 1
fi

echo "Building & starting Caddy (HTTPS) + MySQL 8 + API + Next.js Web..."
docker compose up -d --build

echo "Seeding 17 wedding templates & demo data (idempotent)..."
docker compose exec -T api npx tsx prisma/seed.ts || true

echo "=== Deployment Complete! ==="
echo "Website: https://$(grep '^APP_DOMAIN=' .env | cut -d= -f2)"
echo "API:     https://api.$(grep '^APP_DOMAIN=' .env | cut -d= -f2)/health"
echo "Sitemap: https://$(grep '^APP_DOMAIN=' .env | cut -d= -f2)/sitemap.xml"
