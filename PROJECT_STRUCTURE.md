# 📂 InsurTech360 - Project Structure

```
POC_APP/
│
├── 📄 README.md                          # Documentazione principale del progetto
├── 📄 QUICK_START.md                     # Guida rapida per iniziare
├── 📄 CONTRIBUTING.md                    # Linee guida per contribuire
├── 📄 docker-compose.yml                 # Orchestrazione di tutti i servizi
├── 📄 .env.example                       # Template variabili ambiente
├── 📄 .gitignore                         # File da ignorare in Git
├── 🔧 setup.sh                           # Script di setup automatico
│
├── 📁 services/                          # Microservizi Backend
│   │
│   ├── 📁 user-service/                  # Servizio Utenti & Autenticazione
│   │   ├── 📄 Dockerfile                 # Container definition
│   │   ├── 📄 package.json               # Node.js dependencies
│   │   ├── 📁 src/
│   │   │   ├── server.ts                 # Entry point
│   │   │   ├── 📁 routes/                # API routes
│   │   │   ├── 📁 controllers/           # Business logic
│   │   │   ├── 📁 models/                # Data models
│   │   │   ├── 📁 middleware/            # Express middleware
│   │   │   └── 📁 utils/                 # Utility functions
│   │   └── 📁 prisma/
│   │       └── schema.prisma             # Database schema
│   │
│   ├── 📁 claims-ai-service/             # Servizio Sinistri AI (Python)
│   │   ├── 📄 Dockerfile
│   │   ├── 📄 requirements.txt           # Python dependencies
│   │   ├── 📄 pyproject.toml
│   │   ├── 📁 src/
│   │   │   ├── main.py                   # FastAPI entry point
│   │   │   ├── config.py                 # Configuration
│   │   │   ├── 📁 routers/               # API endpoints
│   │   │   ├── 📁 services/              # Business logic
│   │   │   │   └── ai_vision.py          # AI/CV pipeline
│   │   │   ├── 📁 models/                # Data models
│   │   │   └── 📁 utils/                 # Utilities
│   │   └── 📁 models/                    # ML models storage
│   │       ├── yolov8n.pt                # YOLO weights
│   │       ├── damage_classifier.h5      # Damage classifier
│   │       └── cost_estimator.pkl        # Cost prediction model
│   │
│   ├── 📁 life-policy-service/           # Servizio Polizze Vita (Node.js)
│   │   ├── 📄 Dockerfile
│   │   ├── 📄 package.json
│   │   ├── 📁 src/
│   │   │   ├── server.ts
│   │   │   ├── 📁 routes/
│   │   │   ├── 📁 services/
│   │   │   │   ├── life-score.service.ts # Calcolo Life Score
│   │   │   │   └── wearable.service.ts   # Integrazione wearable
│   │   │   └── 📁 models/                # MongoDB schemas
│   │   └── 📁 tests/
│   │
│   ├── 📁 property-iot-service/          # Servizio IoT Casa (Go)
│   │   ├── 📄 Dockerfile
│   │   ├── 📄 go.mod
│   │   ├── 📄 go.sum
│   │   ├── 📄 main.go
│   │   ├── 📁 handlers/                  # HTTP handlers
│   │   ├── 📁 services/
│   │   │   ├── iot-gateway.go            # MQTT gateway
│   │   │   └── risk-analyzer.go          # Analisi predittiva
│   │   ├── 📁 models/                    # Data structures
│   │   └── 📁 repository/                # Database access
│   │
│   ├── 📁 notification-service/          # Servizio Notifiche (Node.js)
│   │   ├── 📄 Dockerfile
│   │   ├── 📄 package.json
│   │   ├── 📁 src/
│   │   │   ├── server.ts
│   │   │   ├── 📁 services/
│   │   │   │   ├── email.service.ts      # SendGrid
│   │   │   │   ├── sms.service.ts        # Twilio
│   │   │   │   ├── push.service.ts       # FCM
│   │   │   │   └── websocket.service.ts  # Real-time
│   │   │   └── 📁 templates/             # Email/SMS templates
│   │   └── 📁 tests/
│   │
│   ├── 📁 analytics-service/             # Servizio Analytics (Python)
│   │   ├── 📄 Dockerfile
│   │   ├── 📄 requirements.txt
│   │   ├── 📁 src/
│   │   │   ├── main.py
│   │   │   ├── 📁 services/
│   │   │   │   ├── fraud_detection.py    # ML fraud detection
│   │   │   │   └── reporting.py          # Business intelligence
│   │   │   └── 📁 models/
│   │   └── 📁 notebooks/                 # Jupyter notebooks
│   │
│   └── 📁 iot-gateway/                   # Gateway IoT MQTT (Go)
│       ├── 📄 Dockerfile
│       ├── 📄 go.mod
│       ├── 📄 main.go
│       ├── 📁 mqtt/                      # MQTT broker logic
│       └── 📁 processors/                # Data processors
│
├── 📁 apps/                              # Applicazioni Frontend
│   │
│   ├── 📁 web/                           # Web App (Next.js 14)
│   │   ├── 📄 Dockerfile
│   │   ├── 📄 package.json
│   │   ├── 📄 next.config.js
│   │   ├── 📄 tailwind.config.js
│   │   ├── 📄 tsconfig.json
│   │   ├── 📁 src/
│   │   │   ├── 📁 app/                   # App Router
│   │   │   │   ├── layout.tsx            # Root layout
│   │   │   │   ├── page.tsx              # Home page
│   │   │   │   ├── providers.tsx         # Context providers
│   │   │   │   ├── 📁 claims/            # Claims pages
│   │   │   │   ├── 📁 life/              # Life insurance pages
│   │   │   │   ├── 📁 property/          # Property pages
│   │   │   │   └── 📁 dashboard/         # User dashboard
│   │   │   ├── 📁 components/            # React components
│   │   │   │   ├── 📁 ui/                # UI primitives
│   │   │   │   ├── 📁 claims/            # Claims components
│   │   │   │   ├── 📁 life/              # Life components
│   │   │   │   └── 📁 property/          # Property components
│   │   │   ├── 📁 lib/                   # Utilities
│   │   │   │   ├── api.ts                # API client
│   │   │   │   └── utils.ts              # Helper functions
│   │   │   ├── 📁 hooks/                 # React hooks
│   │   │   ├── 📁 types/                 # TypeScript types
│   │   │   └── 📁 styles/                # CSS styles
│   │   │       └── globals.css
│   │   └── 📁 public/                    # Static assets
│   │
│   └── 📁 mobile/                        # Mobile App (React Native + Expo)
│       ├── 📄 package.json
│       ├── 📄 app.json                   # Expo configuration
│       ├── 📄 tsconfig.json
│       ├── 📁 app/                       # Expo Router
│       │   ├── _layout.tsx               # Root layout
│       │   ├── 📁 (tabs)/                # Bottom tabs navigation
│       │   │   ├── _layout.tsx
│       │   │   ├── index.tsx             # Home tab
│       │   │   ├── claims.tsx            # Claims tab
│       │   │   ├── life.tsx              # Life tab
│       │   │   ├── property.tsx          # Property tab
│       │   │   └── profile.tsx           # Profile tab
│       │   ├── 📁 claims/                # Claims screens
│       │   │   ├── capture.tsx           # Camera capture
│       │   │   └── [id].tsx              # Claim detail
│       │   ├── 📁 life/                  # Life screens
│       │   └── 📁 property/              # Property screens
│       ├── 📁 components/                # React components
│       ├── 📁 hooks/                     # Custom hooks
│       ├── 📁 utils/                     # Utilities
│       └── 📁 assets/                    # Images, fonts
│
├── 📁 gateway/                           # API Gateway
│   └── 📁 kong/
│       ├── 📄 kong.yml                   # Kong declarative config
│       └── 📄 Dockerfile
│
├── 📁 infrastructure/                    # Infrastructure configs
│   │
│   ├── 📁 postgres/
│   │   └── 📁 init-scripts/
│   │       └── 01-init.sql               # DB initialization
│   │
│   ├── 📁 mongodb/
│   │   └── 📁 init-scripts/
│   │
│   ├── 📁 mosquitto/                     # MQTT broker config
│   │   └── mosquitto.conf
│   │
│   ├── 📁 prometheus/                    # Monitoring
│   │   └── prometheus.yml
│   │
│   ├── 📁 grafana/                       # Dashboards
│   │   ├── 📁 dashboards/
│   │   └── 📁 datasources/
│   │
│   ├── 📁 nginx/                         # Reverse proxy (optional)
│   │   └── nginx.conf
│   │
│   └── 📁 kubernetes/                    # K8s manifests (production)
│       ├── 📁 deployments/
│       ├── 📁 services/
│       ├── 📁 ingress/
│       └── 📁 configmaps/
│
├── 📁 .github/                           # GitHub configurations
│   ├── 📁 workflows/
│   │   ├── ci-cd.yml                     # CI/CD pipeline
│   │   ├── security-scan.yml             # Security scanning
│   │   └── deploy.yml                    # Deployment workflow
│   ├── 📁 ISSUE_TEMPLATE/
│   └── 📁 PULL_REQUEST_TEMPLATE/
│
├── 📁 docs/                              # Additional documentation
│   ├── 📄 api.md                         # API documentation
│   ├── 📄 architecture.md                # Architecture details
│   ├── 📄 deployment.md                  # Deployment guide
│   ├── 📄 faq.md                         # FAQ
│   └── 📁 diagrams/                      # Architecture diagrams
│
├── 📁 tests/                             # Integration tests
│   ├── 📁 e2e/                           # End-to-end tests
│   ├── 📁 integration/                   # Integration tests
│   └── 📁 load/                          # Load tests (k6)
│
└── 📁 scripts/                           # Utility scripts
    ├── seed-data.sh                      # Seed database
    ├── backup.sh                         # Backup script
    └── deploy-prod.sh                    # Production deployment
```

## 📊 Database Schema Overview

### PostgreSQL (User Service)
- `users` - User accounts
- `sessions` - JWT sessions
- `policies` - Insurance policies
- `claims` - Claim requests

### PostgreSQL (Claims Service)
- `damage_assessments` - AI analysis results
- `repair_shops` - Partner workshops
- `claim_documents` - Uploaded media

### MongoDB (Life Policy Service)
- `life_policies` - Dynamic policies
- `health_metrics` - Wearable data
- `life_scores` - Daily scores
- `coaching_tips` - Personalized tips

### TimescaleDB (IoT Service)
- `sensor_readings` - Time-series data
- `devices` - IoT devices registry
- `alerts` - Risk alerts
- `maintenance_logs` - Service records

## 🔌 Service Ports

| Service | Port | Protocol |
|---------|------|----------|
| Web App | 3000 | HTTP |
| User Service | 3001 | HTTP |
| Life Policy Service | 3002 | HTTP |
| Notification Service | 3003 | HTTP |
| Claims AI Service | 8001 | HTTP |
| Property IoT Service | 8080 | HTTP |
| Analytics Service | 8003 | HTTP |
| Kong Gateway | 8000 | HTTP |
| Kong Admin | 8002 | HTTP |
| PostgreSQL | 5432 | TCP |
| TimescaleDB | 5433 | TCP |
| MongoDB | 27017 | TCP |
| Redis | 6379 | TCP |
| RabbitMQ | 5672 | AMQP |
| RabbitMQ UI | 15672 | HTTP |
| MQTT Broker | 1883 | MQTT |
| MQTT WebSocket | 9883 | WS |
| MinIO | 9000 | HTTP |
| MinIO Console | 9001 | HTTP |
| Prometheus | 9090 | HTTP |
| Grafana | 3100 | HTTP |
| Jaeger | 16686 | HTTP |

## 🔄 Communication Flow

### Claims Processing
```
Mobile/Web → Kong Gateway → Claims AI Service → AI Vision Service
                                ↓
                          PostgreSQL + MinIO
                                ↓
                          Notification Service → User
```

### Life Score Calculation
```
Wearable API → Life Policy Service → MongoDB
                      ↓
                Life Score Engine
                      ↓
                Premium Adjustment → Notification
```

### IoT Alert System
```
IoT Sensor → MQTT Broker → IoT Gateway → Property IoT Service
                                              ↓
                                        Risk Analysis
                                              ↓
                                    Alert → Notification → User
```

## 🚀 Getting Started

1. **Prerequisites**: Docker, Docker Compose, Node.js, Python, Go
2. **Setup**: Run `./setup.sh`
3. **Access**: Open http://localhost:3000
4. **Documentation**: Read QUICK_START.md

## 📚 Key Technologies

- **Backend**: Node.js, Python (FastAPI), Go
- **Frontend**: Next.js 14, React Native + Expo
- **Databases**: PostgreSQL, MongoDB, TimescaleDB, Redis
- **AI/ML**: TensorFlow, PyTorch, YOLO v8
- **Message Queue**: RabbitMQ, MQTT
- **API Gateway**: Kong
- **Monitoring**: Prometheus, Grafana, Jaeger
- **CI/CD**: GitHub Actions
- **Container**: Docker, Docker Compose

## 🎯 Next Steps

1. Explore the codebase
2. Read architecture documentation
3. Set up development environment
4. Run tests
5. Make your first contribution!

---

**Happy Coding! 🚀**
