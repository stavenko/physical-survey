#!/bin/bash
set -e

echo "Stopping containers..."
docker compose down

echo "Removing postgres volume..."
docker volume rm physical-test_postgres_data 2>/dev/null || true

echo "Starting services..."
docker compose up -d

echo "Done! Database has been reset."
