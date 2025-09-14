# Saadalla Market - One-click Demo (Dockerized)

This demo includes everything (Postgres + Backend + Frontend) and runs with a single command.

## Requirements
- Docker
- Docker Compose

## Run the demo
```bash
docker-compose up --build
```

## Services
- Frontend: http://localhost:3000
- Backend API: http://localhost:4000
- Swagger docs: http://localhost:4000/api/docs
- Database: postgres://saadalldb:saadalldb@localhost:5432/saadalldb

## Default Seed Data
- Admin: admin@saadallah.com / Admin@123
- Seller: seller@saadallah.com / Seller@123
- Customer: customer@saadallah.com / Customer@123
