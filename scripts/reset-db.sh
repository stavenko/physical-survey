#!/bin/bash
set -e

echo "Stopping containers..."
docker compose down

echo "Removing postgres volume..."
docker volume rm physical-test_postgres_data 2>/dev/null || true

echo "Done! Database has been reset."
