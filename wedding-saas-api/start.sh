#!/bin/sh
set -e

# Automatically configure TLS + system CA bundle for TiDB Cloud Serverless
case "$DATABASE_URL" in
  *tidbcloud.com*)
    case "$DATABASE_URL" in
      *sslaccept=*) ;;
      *\?*) export DATABASE_URL="${DATABASE_URL}&sslaccept=strict" ;;
      *) export DATABASE_URL="${DATABASE_URL}?sslaccept=strict" ;;
    esac
    case "$DATABASE_URL" in
      *sslcert=*) ;;
      *\?*) export DATABASE_URL="${DATABASE_URL}&sslcert=/etc/ssl/certs/ca-certificates.crt" ;;
      *) export DATABASE_URL="${DATABASE_URL}?sslcert=/etc/ssl/certs/ca-certificates.crt" ;;
    esac
    ;;
esac

echo "[Boot] Pushing Prisma schema to MySQL..."
./node_modules/.bin/prisma db push --skip-generate

echo "[Boot] Seeding 17 wedding templates..."
node dist/scripts/seedProd.js

echo "[Boot] Starting Express API server..."
exec node dist/server.js
