# Booking API v2

API для бронирования мест на мероприятие.


# Установка и запуск
# Клонировать репозиторий
git clone https://github.com/Anzufff/booking-api-test
cd booking-api-v2

# Настроить окружение

# Создать файл .env (или просто скопировать шаблон):

cp .env.example .env


# Содержимое .env:

NODE_ENV=production
PORT=3000
DATABASE_URL=postgres://postgres:postgres@db:5432/booking_db

# Сборка и запуск контейнеров (API + Postgres + миграции)
docker compose up --build -d

# После запуска:

API: http://localhost:4000/api

Swagger: http://localhost:4000/api/docs

# Структура проекта
booking-api-v2/
├── drizzle/                     # SQL-миграции
│   └── 0000_azoustic_rocket_racer.sql
├── src/                         # NestJS-код
├── docker-compose.yml            # Оркестрация
├── Dockerfile                    # Сборка образа API
├── .env.example                  # Шаблон окружения
└── README.md                     # Документация

# Примеры запросов (доступны в postman)

Создать событие:

POST http://localhost:4000/api/events
Content-Type: application/json

{
  "name": "Conference 2025",
  "totalSeats": 3
}

Забронировать место:

POST http://localhost:4000/api/bookings/reserve
Content-Type: application/json

{
  "eventId": 1,
  "userId": "user123"
}


