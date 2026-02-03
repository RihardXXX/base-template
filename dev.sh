#!/bin/bash
set -e

ENV_FILE=".env"

if [ ! -f "$ENV_FILE" ]; then
  if [ -f .env.example ]; then
    cp .env.example .env
    echo "✅ .env создан из .env.example — проверьте значения"
    exit 1
  else
    echo "❌ .env не найден"
    exit 1
  fi
fi

MODE="${1:-with-nginx}"

if [ "$MODE" == "with-nginx" ]; then
  docker compose -f docker-compose.dev.yml --env-file "$ENV_FILE" --profile with-nginx up --build
else
  docker compose -f docker-compose.dev.yml --env-file "$ENV_FILE" up --build
fi
