# COMP9784-87486 Final Project

Express.js REST API for Ontario license plate assignment, revocation, and verification backed by MongoDB.

## Features

- REST endpoints for assign, revoke, and verify VIN / license plate
- VIN and license plate validation using regular expressions
- MongoDB persistence with revoked plate reuse
- API key authentication (`x-api-key` header)
- Helmet, compression, and rate limiting
- Docker Compose setup (API + MongoDB)

## Prerequisites

- Node.js 22+
- Docker Desktop (optional, for containerized run)
- MongoDB (local or via Docker)

## Environment variables

Copy `.env.example` to `.env` and adjust as needed:

| Variable | Description |
|----------|-------------|
| `PORT` | API port (default `3000`) |
| `MONGODB_URI` | MongoDB connection string |
| `API_KEY` | Required API key for all `/license-plates` routes |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window in ms |
| `RATE_LIMIT_MAX` | Max requests per window |

## Run locally

```bash
npm install
npm run build
npm start
```

Ensure MongoDB is running at the URI in `.env`.

## Run with Docker

```bash
docker compose up --build
```

Stop containers to demonstrate the 503 unavailable response:

```bash
docker compose down
```

## API routes

All routes require header: `x-api-key: <your API key>`

| Route | Method | Description |
|-------|--------|-------------|
| `/license-plates/assign/:vin` | PUT | Assign next available plate |
| `/license-plates/revoke/:vin` | POST | Revoke plate for VIN |
| `/license-plates/verify-vin/:vin` | GET | Check VIN assignment |
| `/license-plates/verify-license-plate/:licensePlate` | GET | Check plate assignment |

## Example

```bash
curl -X PUT http://localhost:3000/license-plates/assign/12345678901234567 \
  -H "x-api-key: your-secret-api-key"
```

## Submission

Repository name: `COMP9784-87486-Final-Project`

Email repository details and build instructions to: roderick.bernardo@georgebrown.ca

Add collaborator `roderickkit-bernardo` if the repository is private.
