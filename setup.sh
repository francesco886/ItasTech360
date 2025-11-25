#!/bin/bash

# InsurTech360 - Setup Script
# This script sets up the development environment

set -e

echo "🚀 InsurTech360 - Setup Script"
echo "================================"
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check prerequisites
echo "📋 Checking prerequisites..."

check_command() {
    if ! command -v $1 &> /dev/null; then
        echo -e "${RED}✗ $1 is not installed${NC}"
        return 1
    else
        echo -e "${GREEN}✓ $1 is installed${NC}"
        return 0
    fi
}

ALL_DEPS_OK=true

check_command docker || ALL_DEPS_OK=false
check_command docker-compose || check_command "docker compose" || ALL_DEPS_OK=false
check_command node || ALL_DEPS_OK=false
check_command python3 || ALL_DEPS_OK=false
check_command go || ALL_DEPS_OK=false

echo ""

if [ "$ALL_DEPS_OK" = false ]; then
    echo -e "${RED}❌ Some prerequisites are missing. Please install them first.${NC}"
    echo ""
    echo "Required installations:"
    echo "  - Docker Desktop: https://www.docker.com/products/docker-desktop"
    echo "  - Node.js 20+: https://nodejs.org/"
    echo "  - Python 3.11+: https://www.python.org/"
    echo "  - Go 1.21+: https://golang.org/"
    exit 1
fi

echo -e "${GREEN}✓ All prerequisites are installed${NC}"
echo ""

# Setup environment variables
echo "🔧 Setting up environment variables..."

if [ ! -f .env ]; then
    cp .env.example .env
    echo -e "${GREEN}✓ Created .env file${NC}"
    echo -e "${YELLOW}⚠️  Please edit .env with your API keys and secrets${NC}"
else
    echo -e "${YELLOW}⚠️  .env file already exists, skipping${NC}"
fi

echo ""

# Generate JWT secret
echo "🔐 Generating JWT secret..."
JWT_SECRET=$(openssl rand -base64 32)
if [ -f .env ]; then
    # Update JWT_SECRET in .env
    if grep -q "JWT_SECRET=" .env; then
        sed -i.bak "s|JWT_SECRET=.*|JWT_SECRET=$JWT_SECRET|" .env
        rm .env.bak
        echo -e "${GREEN}✓ JWT secret generated and updated in .env${NC}"
    fi
fi

echo ""

# Pull Docker images
echo "🐳 Pulling Docker images (this may take a while)..."

docker compose pull

echo -e "${GREEN}✓ Docker images pulled${NC}"
echo ""

# Start infrastructure services first
echo "🚀 Starting infrastructure services..."

docker compose up -d postgres mongodb timescaledb redis rabbitmq mosquitto minio

echo "⏳ Waiting for databases to be ready (30 seconds)..."
sleep 30

echo -e "${GREEN}✓ Infrastructure services started${NC}"
echo ""

# Start application services
echo "🚀 Starting application services..."

docker compose up -d

echo ""
echo -e "${GREEN}✓ All services started${NC}"
echo ""

# Wait for services to be healthy
echo "⏳ Waiting for services to be healthy..."
sleep 10

# Check service health
echo ""
echo "🏥 Checking service health..."

check_health() {
    SERVICE_NAME=$1
    URL=$2
    
    if curl -f -s $URL > /dev/null; then
        echo -e "${GREEN}✓ $SERVICE_NAME is healthy${NC}"
    else
        echo -e "${RED}✗ $SERVICE_NAME is not responding${NC}"
    fi
}

check_health "User Service" "http://localhost:3001/health"
check_health "Claims AI Service" "http://localhost:8001/health"
check_health "Life Policy Service" "http://localhost:3002/health"
check_health "Property IoT Service" "http://localhost:8080/health"
check_health "Notification Service" "http://localhost:3003/health"
check_health "Web App" "http://localhost:3000"
check_health "Kong Gateway" "http://localhost:8000"

echo ""
echo "================================"
echo -e "${GREEN}✅ Setup complete!${NC}"
echo ""
echo "🌐 Access your services:"
echo "  - Web App: http://localhost:3000"
echo "  - API Gateway: http://localhost:8000"
echo "  - Kong Admin: http://localhost:8002"
echo "  - Grafana: http://localhost:3100 (admin/admin)"
echo "  - Prometheus: http://localhost:9090"
echo "  - RabbitMQ: http://localhost:15672 (guest/guest)"
echo "  - MinIO: http://localhost:9001 (minioadmin/minioadmin)"
echo ""
echo "📚 Next steps:"
echo "  1. Edit .env with your API keys"
echo "  2. Visit http://localhost:3000 to see the web app"
echo "  3. Check docker compose logs -f to see service logs"
echo "  4. Read QUICK_START.md for more information"
echo ""
echo "🐛 Troubleshooting:"
echo "  - View logs: docker compose logs -f"
echo "  - Restart services: docker compose restart"
echo "  - Stop all: docker compose down"
echo ""
echo "Happy coding! 🚀"
