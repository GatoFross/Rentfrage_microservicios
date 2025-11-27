# Rentfrage Microservicios

A microservices-based architecture for managing house rentals. This project provides a scalable solution for property management, user management, and rental transactions.

## Architecture

The system consists of four main components:

- **API Gateway** (Port 3000): Routes requests to appropriate microservices
- **Houses Service** (Port 3001): Manages property listings
- **Users Service** (Port 3002): Handles user registration and management
- **Rentals Service** (Port 3003): Manages rental transactions

## Prerequisites

- Node.js 18+ (for local development)
- Docker and Docker Compose (for containerized deployment)

## Quick Start

### Using Docker Compose (Recommended)

```bash
# Build and start all services
docker-compose up --build

# Stop all services
docker-compose down
```

### Local Development

Install dependencies and start each service:

```bash
# Houses Service
cd services/houses
npm install
npm run dev

# Users Service
cd services/users
npm install
npm run dev

# Rentals Service
cd services/rentals
npm install
npm run dev

# API Gateway
cd api-gateway
npm install
npm run dev
```

## API Endpoints

### Houses Service

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/houses | Get all houses |
| GET | /api/houses/:id | Get house by ID |
| POST | /api/houses | Create a new house |
| PUT | /api/houses/:id | Update a house |
| DELETE | /api/houses/:id | Delete a house |
| GET | /api/houses/status/available | Get available houses |

### Users Service

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/users | Get all users |
| GET | /api/users/:id | Get user by ID |
| POST | /api/users | Create a new user |
| PUT | /api/users/:id | Update a user |
| DELETE | /api/users/:id | Delete a user |
| GET | /api/users/role/:role | Get users by role |

### Rentals Service

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/rentals | Get all rentals |
| GET | /api/rentals/:id | Get rental by ID |
| POST | /api/rentals | Create a new rental |
| PUT | /api/rentals/:id | Update a rental |
| DELETE | /api/rentals/:id | Delete a rental |
| GET | /api/rentals/tenant/:tenantId | Get rentals by tenant |
| GET | /api/rentals/house/:houseId | Get rentals by house |
| GET | /api/rentals/status/active | Get active rentals |

## Example Requests

### Create a House

```bash
curl -X POST http://localhost:3000/api/houses \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Beautiful House",
    "description": "A beautiful 3-bedroom house",
    "address": "123 Main Street",
    "price": 1500,
    "bedrooms": 3,
    "bathrooms": 2,
    "area": 150
  }'
```

### Create a User

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securepassword",
    "phone": "+1234567890",
    "role": "tenant"
  }'
```

### Create a Rental

```bash
curl -X POST http://localhost:3000/api/rentals \
  -H "Content-Type: application/json" \
  -d '{
    "houseId": "house-uuid-here",
    "tenantId": "user-uuid-here",
    "startDate": "2024-01-01",
    "endDate": "2024-12-31",
    "monthlyRent": 1500
  }'
```

## Project Structure

```
Rentfrage_microservicios/
├── api-gateway/
│   ├── src/
│   │   └── index.js
│   ├── Dockerfile
│   ├── package.json
│   └── .env.example
├── services/
│   ├── houses/
│   │   ├── src/
│   │   │   └── index.js
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   └── .env.example
│   ├── users/
│   │   ├── src/
│   │   │   └── index.js
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   └── .env.example
│   └── rentals/
│       ├── src/
│       │   └── index.js
│       ├── Dockerfile
│       ├── package.json
│       └── .env.example
├── docker-compose.yml
├── .gitignore
└── README.md
```

## Health Checks

Each service exposes a `/health` endpoint:

```bash
curl http://localhost:3000/health  # API Gateway
curl http://localhost:3001/health  # Houses Service
curl http://localhost:3002/health  # Users Service
curl http://localhost:3003/health  # Rentals Service
```

## Environment Variables

### API Gateway
- `PORT`: Server port (default: 3000)
- `HOUSES_SERVICE_URL`: Houses service URL
- `USERS_SERVICE_URL`: Users service URL
- `RENTALS_SERVICE_URL`: Rentals service URL

### Services
- `PORT`: Server port (default: 3001/3002/3003)

## License

MIT