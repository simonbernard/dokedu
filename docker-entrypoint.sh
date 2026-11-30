#!/bin/sh
set -e

echo "Running database migrations..."
bun run db:migrate

echo "Starting Dokedu..."
exec bun run --bun .output/server/index.mjs
