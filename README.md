# Uzbekistan Heritage & Travel Guide

Full-stack platform highlighting Uzbekistan travel locations, cultural guidance, and a Plov Radar recommendation engine.

## Stack

- Backend: Node.js + Express + PostgreSQL + PostGIS
- Frontend: React + Vite + TailwindCSS + i18next (PWA)
- Mobile: React Native (Expo)
- DevOps: Docker + docker-compose

## Quick Start (Docker)

1. From `C:\Users\Python\uzbekistan-heritage`, run:

```bash
docker-compose up --build
```

2. Open the apps:

- Frontend: http://localhost:5173
- Backend: http://localhost:4000/api
- Swagger: http://localhost:4000/api/docs

## Local Development

### Database

Create the database and run schema + seed:

```bash
psql postgres://postgres:postgres@localhost:5432/uz_heritage -f database/init.sql
```

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Mobile (Expo)

```bash
cd mobile
npm install
npm run start
```

## Environment

Copy `.env.example` to `.env` and update values as needed.

## API Overview

Full OpenAPI spec lives at `docs/swagger.yaml`.

## Notes

- PostGIS is required. `ST_DWithin` is used for nearby queries.
- PWA service worker caches API responses and key content.
