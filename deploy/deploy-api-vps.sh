#!/usr/bin/env bash
set -euo pipefail

# One-command Backend-only deploy script for Small VPS (1-2GB RAM)
# Frontend runs FREE on Vercel -> thiepcuoipro.vn
# This VPS only runs Caddy HTTPS + MySQL 8 (low-RAM tuned) + Express API -> api.thiepcuoipro.vn
echo "=== ThiepCuoiPro Backend-Only Small VPS Deploy ==="

if ! command -v docker >/dev/null 2>&1; then
  echo "Installing Docker..."
  curl -fsSL https://get.docker.com | sh
  sudo systemctl enable --now docker
fi

if [ ! -f ".env" ]; then
  cp .env.production.example .env
  echo "Created .env — PLEASE EDIT SECRETS (nano .env), then re-run this script."
  exit 1
fi

docker compose -f docker-compose.api-only.yml up -d --build

DOMAIN=$(grep '^APP_DOMAIN=' .env | cut -d= -f2)
echo "=== Backend Ready! ==="
echo "Health check: https://api.${DOMAIN}/health"
echo "Templates:    https://api.${DOMAIN}/api/templates"
