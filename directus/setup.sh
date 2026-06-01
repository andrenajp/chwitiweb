#!/bin/bash
set -e

DIRECTUS_URL="${DIRECTUS_URL:-http://localhost:8055}"
ADMIN_EMAIL="${DIRECTUS_ADMIN_EMAIL:-admin@chwitiweb.com}"
ADMIN_PASSWORD="${DIRECTUS_ADMIN_PASSWORD:-ChangeMe1234!}"

echo "Waiting for Directus to be ready..."
until curl -sf "$DIRECTUS_URL/server/health" > /dev/null 2>&1; do
  echo "  Directus not ready yet, waiting..."
  sleep 2
done

echo "Directus is ready. Running collection setup..."
DIRECTUS_URL="$DIRECTUS_URL" DIRECTUS_ADMIN_EMAIL="$ADMIN_EMAIL" DIRECTUS_ADMIN_PASSWORD="$ADMIN_PASSWORD" \
  node "$(dirname "$0")/setup-collections.js"
echo "Setup complete!"