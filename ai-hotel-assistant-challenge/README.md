# AI Hotel Assistant Backend

## Overview
Backend system for AI Hotel Assistant:
- Chat API (v1 & v2)
- Booking API
- Redis caching for low latency
- Postgres database for bookings
- Dockerized for easy deployment

## APIs

### POST /chat
Request: { "message": "Hello", "version": "v1" }  
Response: { "version": "v1", "response": "🤖 Basic AI: You said 'Hello'" }

### POST /booking
Request: { "user": "Achuth", "room": "Suite", "date": "2026-03-25" }  
Response: { "message": "Booking saved to DB", "booking": { ... } }

### GET /bookings
Response: List of all bookings

## Deployment
1. Docker network:
   `docker network create ai-hotel-network`  
2. Run Postgres:
   `docker run --name ai-hotel-db --network ai-hotel-network -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=ai_hotel -p 5432:5432 -d postgres:15`  
3. Run Redis:
   `docker run --name ai-hotel-redis --network ai-hotel-network -p 6379:6379 -d redis:latest`  
4. Run App:
   `docker run --name ai-hotel --network ai-hotel-network -e DB_HOST=ai-hotel-db -e DB_USER=postgres -e DB_PASSWORD=postgres -e DB_NAME=ai_hotel -e DB_PORT=5432 -e REDIS_HOST=ai-hotel-redis -p 3000:3000 -d ai-hotel`

## Architecture
   VPC (AWS) -> Public Subnet
├─ ECS / EC2 running Node.js app (Dockerized)
├─ RDS (Postgres) for bookings
├─ ElastiCache (Redis) for caching
├─ ALB (Application Load Balancer) for routing

## Design Decisions
- Dockerized app for easy deployment and portability
- Redis caching to reduce latency on repeated queries
- Postgres for persistent booking data
- API versioning (v1, v2) for ML/AI model updates
- CI/CD can be added via GitHub Actions or AWS CodePipeline

## Testing
Use curl or Postman to test endpoints:

- curl -X POST http://localhost:3000/booking -H "Content-Type: application/json" -d '{"user":"Alice","room":"Deluxe","date":"2026-04-01"}'
- curl -X POST http://localhost:3000/chat -H "Content-Type: application/json" -d '{"message":"Hello","version":"v2"}'
- curl http://localhost:3000/bookings