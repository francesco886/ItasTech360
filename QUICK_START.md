# 🚀 Quick Start Guide

## Prerequisites

Ensure you have installed:
- Docker Desktop (v24+)
- Docker Compose (v2.23+)
- Node.js (v20+) - for local development
- Python (v3.11+) - for AI services development
- Go (v1.21+) - for IoT services development

## 🏁 Getting Started

### 1. Clone & Setup

```bash
# Clone the repository
git clone <repository-url>
cd POC_APP

# Copy environment variables
cp .env.example .env

# Edit .env with your configurations (API keys, etc.)
nano .env
```

### 2. Start All Services

```bash
# Start entire platform with Docker Compose
docker compose up -d

# View logs
docker compose logs -f

# Check service health
docker compose ps
```

### 3. Access the Applications

After all services are running (wait 2-3 minutes):

| Service | URL | Credentials |
|---------|-----|-------------|
| **Web App** | http://localhost:3000 | - |
| **API Gateway (Kong)** | http://localhost:8000 | - |
| **Kong Admin GUI** | http://localhost:8002 | - |
| **Grafana** | http://localhost:3100 | admin/admin |
| **Prometheus** | http://localhost:9090 | - |
| **Jaeger Tracing** | http://localhost:16686 | - |
| **RabbitMQ UI** | http://localhost:15672 | guest/guest |
| **MinIO Console** | http://localhost:9001 | minioadmin/minioadmin |

### 4. Initialize the Database

```bash
# Run database migrations
docker compose exec user-service npm run migrate

# Seed sample data (optional)
docker compose exec user-service npm run seed
```

### 5. Test the Platform

```bash
# Test health endpoints
curl http://localhost:8000/api/auth/health
curl http://localhost:8000/api/claims/health
curl http://localhost:8000/api/life/health
curl http://localhost:8000/api/property/health

# Create a test user
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@insurtech360.com",
    "password": "SecurePassword123!",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

## 📱 Mobile App Setup

### iOS

```bash
cd apps/mobile

# Install dependencies
npm install

# Start Expo
npx expo start

# Press 'i' to open iOS Simulator
# Or scan QR code with Expo Go app
```

### Android

```bash
cd apps/mobile

# Install dependencies
npm install

# Start Expo
npx expo start

# Press 'a' to open Android Emulator
# Or scan QR code with Expo Go app
```

## 🛠️ Development Mode

### Run Individual Services Locally

#### User Service (Node.js)

```bash
cd services/user-service
npm install
npm run dev
```

#### Claims AI Service (Python)

```bash
cd services/claims-ai-service
pip install -r requirements.txt
uvicorn src.main:app --reload --port 8001
```

#### Life Policy Service (Node.js)

```bash
cd services/life-policy-service
npm install
npm run dev
```

#### Property IoT Service (Go)

```bash
cd services/property-iot-service
go mod download
go run main.go
```

### Web App Development

```bash
cd apps/web
npm install
npm run dev
```

Visit http://localhost:3000

## 🔧 Common Commands

### Docker Compose

```bash
# Start all services
docker compose up -d

# Stop all services
docker compose down

# Restart a specific service
docker compose restart user-service

# View logs of specific service
docker compose logs -f claims-ai-service

# Rebuild and restart
docker compose up -d --build

# Remove all containers and volumes (DESTRUCTIVE)
docker compose down -v
```

### Database Operations

```bash
# Connect to PostgreSQL
docker compose exec postgres psql -U postgres -d insurtech

# Connect to MongoDB
docker compose exec mongodb mongosh -u admin -p admin

# Connect to TimescaleDB
docker compose exec timescaledb psql -U timescale -d insurtech_iot

# Redis CLI
docker compose exec redis redis-cli
```

### Service Management

```bash
# Scale a service
docker compose up -d --scale user-service=3

# Check resource usage
docker stats

# Clean up unused resources
docker system prune -a
```

## 🧪 Testing

### Run Unit Tests

```bash
# User Service
cd services/user-service
npm test

# Claims AI Service
cd services/claims-ai-service
pytest

# Integration Tests
docker compose -f docker-compose.test.yml up --abort-on-container-exit
```

### Load Testing

```bash
# Install k6
brew install k6  # macOS
# or download from k6.io

# Run load test
k6 run tests/load/claims-load-test.js
```

## 🐛 Troubleshooting

### Services Won't Start

```bash
# Check Docker resources (needs 8GB+ RAM)
docker info

# Check if ports are already in use
lsof -i :3000
lsof -i :8000

# View service logs for errors
docker compose logs user-service
docker compose logs claims-ai-service
```

### Database Connection Issues

```bash
# Ensure databases are healthy
docker compose ps

# Reset databases (DESTRUCTIVE)
docker compose down -v
docker compose up -d postgres mongodb timescaledb redis
# Wait 30 seconds for initialization
docker compose up -d
```

### Out of Memory Errors

```bash
# Increase Docker Desktop memory allocation
# Docker Desktop → Settings → Resources → Memory → 8GB+

# Or reduce running services
docker compose up -d postgres redis user-service claims-ai-service web-app
```

### Permission Issues (Linux)

```bash
# Fix volume permissions
sudo chown -R $USER:$USER .

# Add user to docker group
sudo usermod -aG docker $USER
newgrp docker
```

## 🔐 Security Notes

### Before Production

1. **Change all default passwords** in `.env`
2. **Generate secure JWT secrets**:
   ```bash
   openssl rand -base64 32
   ```
3. **Update API keys** for external services
4. **Enable SSL/TLS** certificates
5. **Configure firewall** rules
6. **Set up secrets management** (AWS Secrets Manager, Vault)

### Environment Variables

Never commit `.env` file to Git. Always use `.env.example` as template.

## 📊 Monitoring

### View Metrics

```bash
# Prometheus metrics
open http://localhost:9090

# Grafana dashboards
open http://localhost:3100
```

### View Traces

```bash
# Jaeger UI
open http://localhost:16686
```

### Application Logs

```bash
# All services
docker compose logs -f

# Specific service
docker compose logs -f claims-ai-service

# Follow with timestamps
docker compose logs -tf user-service
```

## 🎯 Next Steps

1. **Explore the Web App**: http://localhost:3000
2. **Try filing a claim**: Upload a car damage photo
3. **Connect a wearable**: Integrate Apple Health / Google Fit
4. **Add IoT sensors**: Configure smart home devices
5. **View Analytics**: Check Grafana dashboards

## 📚 Additional Resources

- [Architecture Documentation](./README.md)
- [API Documentation](./docs/api.md)
- [Contributing Guide](./CONTRIBUTING.md)
- [FAQ](./docs/faq.md)

## 💬 Support

- **Issues**: Create a GitHub issue
- **Email**: support@insurtech360.com
- **Docs**: https://docs.insurtech360.com
- **Slack**: Join our community

---

**Happy Coding! 🚀**
