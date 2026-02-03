# Coffee Shops Template (Docker Skeleton)

Минимальная болванка на основе docker-структуры текущего проекта.
Сервисы и порты совпадают: `nginx → frontend:3000`, `nginx → backend:3001`, `/api`, `/socket.io`.

## Структура
```
.
├── backend/                # минимальный API + Socket.IO
├── frontend/               # минимальный frontend (static)
├── nginx/                  # reverse proxy (dev/prod)
├── docker-compose.yml      # production
├── docker-compose.dev.yml  # development
├── .env.example
└── dev.sh
```

## Быстрый старт (dev)
```bash
cp .env.example .env
./dev.sh
```

## Без Nginx (dev)
```bash
docker compose -f docker-compose.dev.yml up --build
```

## Production
```bash
docker compose up -d
```

## Проверка
- Frontend: http://localhost (через Nginx) или http://localhost:3000
- Backend API: http://localhost/api/health
- Socket.IO: ws://localhost/socket.io

