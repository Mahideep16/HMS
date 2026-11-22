# CareSphere HMS — Production Deployment Guide

## 1. Containerized Docker Architecture

The application is deployed using Docker Compose for small-to-medium multispeciality hospitals (100–200 beds):

```yaml
# docker-compose.prod.yml
version: '3.8'

services:
  postgres:
    image: postgres:16-alpine
    restart: always
    environment:
      POSTGRES_DB: caresphere_db
      POSTGRES_USER: ${DB_USER}
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - pgdata:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    restart: always

  backend:
    build: ./backend
    restart: always
    command: gunicorn config.wsgi:application --bind 0.0.0.0:8000 --workers 4
    depends_on:
      - postgres
      - redis

  celery_worker:
    build: ./backend
    restart: always
    command: celery -A config worker -l info
    depends_on:
      - backend
      - redis

  frontend:
    build: ./frontend
    restart: always
    ports:
      - "3000:3000"

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - ./certs:/etc/nginx/ssl:ro
    depends_on:
      - frontend
      - backend

volumes:
  pgdata:
```

## 2. Backup & Recovery Operations
- Automated daily PostgreSQL dumps with WAL archiving.
- Encrypted off-site replication.
- Periodic disaster recovery restoration drill.
