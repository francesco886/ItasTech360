# 🚀 InsurTech360 - Piattaforma Assicurativa Innovativa

## 📋 Panoramica

**InsurTech360** è una piattaforma assicurativa all'avanguardia che rivoluziona il settore insurance attraverso l'integrazione di AI, IoT e analisi predittiva. La piattaforma unifica tre aree chiave in un'unica soluzione web e mobile:

1. **🚗 Fast-Track AI Claims** - Gestione sinistri auto con AI vision
2. **❤️ Dynamic Policy Coach** - Polizze vita dinamiche basate su wearable
3. **🏡 IoT Preventive Coverage** - Prevenzione danni casa tramite IoT

---

## 💡 USP (Unique Selling Proposition)

### Proposta di Valore Unica

**"Da reattivo a predittivo: l'assicurazione che previene, non solo risarcisce"**

InsurTech360 trasforma il modello assicurativo tradizionale da:
- ❌ **Modello Reattivo**: Attesa del sinistro → Denuncia → Perito → Risarcimento (settimane)
- ✅ **Modello Predittivo e Preventivo**: AI/IoT predice → Previene → Risarcimento istantaneo (minuti)

### Vantaggi Competitivi

#### Per gli Assicurati:
- ⚡ **Risarcimento istantaneo** per sinistri auto entro 15 minuti (vs 15-30 giorni)
- 💰 **Premi dinamici** fino al -40% per comportamenti virtuosi
- 🛡️ **Prevenzione attiva** dei danni domestici con interventi preventivi gratuiti
- 📱 **Esperienza unificata** su app mobile/web per tutte le polizze

#### Per la Compagnia:
- 💵 **Riduzione costi operativi** del 60% (automazione perizie, prevenzione danni)
- 📉 **Loss Ratio migliorato** del 25% attraverso prevenzione IoT
- 🎯 **Customer retention** +45% grazie a gamification e premi dinamici
- 🤖 **Efficienza processi** con 80% delle richieste gestite da AI

---

## 🏗️ Architettura a Microservizi

### Architettura di Alto Livello

```
┌─────────────────────────────────────────────────────────────────┐
│                     API Gateway (Kong/NGINX)                     │
│                      + Rate Limiting + Auth                      │
└────────────────────────────┬────────────────────────────────────┘
                             │
        ┌────────────────────┴────────────────────┐
        │                                         │
   ┌────▼─────┐                            ┌─────▼────┐
   │  Web App │                            │  Mobile  │
   │ (Next.js)│                            │  (RN)    │
   └────┬─────┘                            └─────┬────┘
        │                                        │
        └────────────────┬───────────────────────┘
                         │
    ┌────────────────────┼────────────────────┐
    │                    │                    │
┌───▼──────┐    ┌───────▼────────┐   ┌──────▼──────┐
│  User    │    │  Claims AI     │   │  Life Policy│
│ Service  │    │    Service     │   │   Service   │
│ (Node.js)│    │   (Python)     │   │  (Node.js)  │
└───┬──────┘    └───────┬────────┘   └──────┬──────┘
    │                   │                    │
┌───▼──────┐    ┌───────▼────────┐   ┌──────▼──────┐
│ Property │    │  Notification  │   │  AI Vision  │
│ IoT Svc  │    │    Service     │   │   Service   │
│ (Go)     │    │   (Node.js)    │   │  (Python)   │
└───┬──────┘    └───────┬────────┘   └──────┬──────┘
    │                   │                    │
    └───────────────────┼────────────────────┘
                        │
        ┌───────────────┴───────────────┐
        │                               │
┌───────▼────────┐            ┌─────────▼────────┐
│  Message Queue │            │   Data Lake      │
│   (RabbitMQ)   │            │ (MinIO/S3)       │
└────────────────┘            └──────────────────┘
```

### Microservizi Principali

#### 1. **User Service** (Node.js + Express + PostgreSQL)
- Gestione autenticazione (JWT + OAuth2)
- Profili utente e KYC
- Gestione polizze attive
- CRUD operazioni base

#### 2. **Claims AI Service** (Python + FastAPI + PostgreSQL + Redis)
**Funzionalità Fast-Track AI Claims**
- Upload video/foto sinistri
- Analisi AI con Computer Vision (YOLO/TensorFlow)
- Stima danni e costi riparazione
- Approvazione automatica risarcimenti
- Integrazione carrozzerie convenzionate

#### 3. **Life Policy Service** (Node.js + Express + MongoDB)
**Funzionalità Dynamic Policy Coach**
- Integrazione wearable (Apple Health, Google Fit, Fitbit API)
- Calcolo Life Score giornaliero
- Modulazione premi mensili
- Coaching personalizzato
- Dashboard wellness gamificata

#### 4. **Property IoT Service** (Go + Gin + TimescaleDB)
**Funzionalità IoT Preventive Coverage**
- Gateway IoT (MQTT broker)
- Ingestion dati sensori tempo reale
- Analisi predittiva rischi
- Sistema alerting preventivo
- Dispatch tecnici manutenzione

#### 5. **AI Vision Service** (Python + FastAPI + TensorFlow/PyTorch)
- Modelli CV per analisi danni auto
- Object detection (parti danneggiate)
- Damage severity assessment
- Cost estimation ML model
- Model versioning e A/B testing

#### 6. **Notification Service** (Node.js + Express + Redis)
- Push notifications (FCM)
- Email (SendGrid)
- SMS (Twilio)
- In-app notifications
- Template engine

#### 7. **Analytics Service** (Python + FastAPI + ClickHouse)
- Data aggregation e reporting
- Business intelligence
- Fraud detection ML
- Predictive analytics
- Dashboard amministrativa

#### 8. **IoT Gateway Service** (Go + MQTT + Redis)
- MQTT broker per sensori
- Device management
- Data normalization
- Time-series storage
- Real-time stream processing

---

## 🛠️ Stack Tecnologico Dettagliato

### Backend Services

| Microservizio | Linguaggio | Framework | Database | Cache | Message Queue |
|--------------|-----------|-----------|----------|-------|---------------|
| **User Service** | Node.js 20 | Express.js | PostgreSQL 16 | Redis | RabbitMQ |
| **Claims AI Service** | Python 3.11 | FastAPI | PostgreSQL 16 | Redis | RabbitMQ |
| **Life Policy Service** | Node.js 20 | Express.js | MongoDB 7 | Redis | RabbitMQ |
| **Property IoT Service** | Go 1.21 | Gin | TimescaleDB | Redis | RabbitMQ |
| **AI Vision Service** | Python 3.11 | FastAPI | MinIO (S3) | Redis | - |
| **Notification Service** | Node.js 20 | Express.js | Redis | Redis | RabbitMQ |
| **Analytics Service** | Python 3.11 | FastAPI | ClickHouse | Redis | RabbitMQ |
| **IoT Gateway** | Go 1.21 | Gin + MQTT | TimescaleDB | Redis | MQTT |

### Frontend

#### Web Application
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript 5
- **UI Library**: React 18
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: Zustand + React Query
- **Forms**: React Hook Form + Zod
- **Maps**: Mapbox GL JS
- **Charts**: Recharts
- **Real-time**: Socket.io Client

#### Mobile Application
- **Framework**: React Native 0.73 (Expo)
- **Language**: TypeScript 5
- **Navigation**: React Navigation
- **State Management**: Zustand + React Query
- **UI Library**: React Native Paper
- **Camera/Video**: Expo Camera
- **Health Data**: React Native Health / HealthKit / Google Fit
- **Maps**: React Native Maps
- **Push**: Expo Notifications

### Infrastructure & DevOps

#### Containerization
- **Docker** 24+
- **Docker Compose** 2.23+
- **Container Registry**: Docker Hub / AWS ECR

#### Orchestration (Production)
- **Kubernetes** 1.28+
- **Helm** Charts
- **Ingress**: NGINX Ingress Controller

#### API Gateway
- **Kong Gateway** (Open Source)
- Rate limiting, authentication, logging
- Service discovery
- Load balancing

#### CI/CD
- **GitHub Actions**
  - Automated testing (Jest, Pytest)
  - Docker image building
  - Semantic versioning
  - Deployment pipelines
- **Alternative**: GitLab CI/Jenkins

#### Monitoring & Logging
- **Logging**: ELK Stack (Elasticsearch + Logstash + Kibana)
- **Metrics**: Prometheus + Grafana
- **Tracing**: Jaeger (OpenTelemetry)
- **APM**: Sentry (Error tracking)
- **Uptime**: UptimeRobot

#### Message Queue & Caching
- **RabbitMQ** 3.12 (AMQP)
- **Redis** 7.2 (Cache + Pub/Sub)
- **MQTT Broker** (Eclipse Mosquitto)

#### AI/ML Infrastructure
- **Model Training**: TensorFlow 2.15 / PyTorch 2.1
- **Model Serving**: TensorFlow Serving / TorchServe
- **MLOps**: MLflow
- **Computer Vision**: OpenCV, YOLO v8
- **NLP**: Transformers (Hugging Face)

#### Data Storage
- **Relational**: PostgreSQL 16 (User, Claims)
- **Document**: MongoDB 7 (Life policies)
- **Time-Series**: TimescaleDB (IoT data)
- **Analytics**: ClickHouse (OLAP)
- **Object Storage**: MinIO (S3-compatible)
- **Data Lake**: Apache Parquet + MinIO

#### Security
- **Authentication**: JWT + OAuth 2.0
- **API Security**: Kong rate limiting + API keys
- **Secrets Management**: HashiCorp Vault / AWS Secrets Manager
- **SSL/TLS**: Let's Encrypt + Cert Manager
- **Vulnerability Scanning**: Trivy

---

## 🐳 Configurazione Docker & Docker Compose

### Struttura Docker

```
POC_APP/
├── docker-compose.yml              # Orchestrazione completa
├── docker-compose.dev.yml          # Override per sviluppo
├── docker-compose.prod.yml         # Override per produzione
├── .env.example                    # Variabili ambiente template
│
├── services/
│   ├── user-service/
│   │   ├── Dockerfile
│   │   ├── src/
│   │   └── package.json
│   │
│   ├── claims-ai-service/
│   │   ├── Dockerfile
│   │   ├── src/
│   │   └── requirements.txt
│   │
│   ├── life-policy-service/
│   │   ├── Dockerfile
│   │   ├── src/
│   │   └── package.json
│   │
│   ├── property-iot-service/
│   │   ├── Dockerfile
│   │   ├── main.go
│   │   └── go.mod
│   │
│   ├── ai-vision-service/
│   │   ├── Dockerfile
│   │   ├── src/
│   │   └── requirements.txt
│   │
│   ├── notification-service/
│   │   ├── Dockerfile
│   │   ├── src/
│   │   └── package.json
│   │
│   ├── analytics-service/
│   │   ├── Dockerfile
│   │   ├── src/
│   │   └── requirements.txt
│   │
│   └── iot-gateway/
│       ├── Dockerfile
│       ├── main.go
│       └── go.mod
│
├── apps/
│   ├── web/                        # Next.js app
│   │   ├── Dockerfile
│   │   ├── src/
│   │   └── package.json
│   │
│   └── mobile/                     # React Native app
│       ├── App.tsx
│       ├── package.json
│       └── app.json
│
├── gateway/
│   └── kong/
│       ├── kong.yml                # Declarative config
│       └── Dockerfile
│
└── infrastructure/
    ├── postgres/
    │   └── init-scripts/
    ├── mongodb/
    │   └── init-scripts/
    └── nginx/
        └── nginx.conf
```

### Docker Compose Overview

Il file `docker-compose.yml` include:

**Databases (6 servizi)**
- PostgreSQL (User + Claims)
- MongoDB (Life policies)
- TimescaleDB (IoT time-series)
- ClickHouse (Analytics)
- Redis (Cache + Sessions)
- MinIO (Object storage)

**Message Queue (2 servizi)**
- RabbitMQ (AMQP)
- Mosquitto (MQTT broker)

**Microservices (8 servizi)**
- user-service (porta 3001)
- claims-ai-service (porta 8001)
- life-policy-service (porta 3002)
- property-iot-service (porta 8080)
- ai-vision-service (porta 8002)
- notification-service (porta 3003)
- analytics-service (porta 8003)
- iot-gateway (porta 1883/8883)

**Frontend (1 servizio)**
- web-app (porta 3000)

**Gateway (1 servizio)**
- kong-gateway (porta 8000/8443)

**Monitoring (3 servizi)**
- Prometheus (porta 9090)
- Grafana (porta 3100)
- Jaeger (porta 16686)

**Totale: ~21 container**

---

## 🚀 Quick Start

### Prerequisiti

```bash
# Verifica versioni
docker --version          # >= 24.0
docker compose version    # >= 2.23
node --version           # >= 20.0
python --version         # >= 3.11
go version              # >= 1.21
```

### Installazione Locale

```bash
# 1. Clone repository
git clone <repo-url>
cd POC_APP

# 2. Copia environment variables
cp .env.example .env

# 3. Avvia tutti i servizi
docker compose up -d

# 4. Verifica stato
docker compose ps

# 5. Visualizza logs
docker compose logs -f

# 6. Accedi alle applicazioni
# Web App: http://localhost:3000
# API Gateway: http://localhost:8000
# Grafana: http://localhost:3100 (admin/admin)
# RabbitMQ UI: http://localhost:15672 (guest/guest)
```

### Sviluppo Servizi Singoli

```bash
# Backend service
cd services/user-service
npm install
npm run dev

# AI service
cd services/claims-ai-service
pip install -r requirements.txt
uvicorn src.main:app --reload

# Web app
cd apps/web
npm install
npm run dev

# Mobile app
cd apps/mobile
npm install
npx expo start
```

---

## 📱 Funzionalità Dettagliate

### 1. 🚗 Fast-Track AI Claims

**User Flow:**
1. Utente coinvolto in sinistro → Apre app
2. Registra video 360° del danno (30-60 secondi)
3. AI analizza in tempo reale:
   - Identifica parti danneggiate (cofano, paraurti, faro...)
   - Classifica severità (lieve/medio/grave)
   - Stima costo riparazione
4. Se risarcimento < €3000 + responsabilità chiara → **Approvazione automatica**
5. Bonifico istantaneo o prenotazione carrozzeria

**Tecnologie Chiave:**
- Computer Vision: YOLO v8 per object detection
- ML Model: Random Forest per cost estimation
- Training dataset: 500K+ immagini sinistri etichettate

### 2. ❤️ Dynamic Policy Coach

**User Flow:**
1. Connetti wearable (Apple Watch, Fitbit, Garmin)
2. App sincronizza dati giornalieri:
   - Passi/attività fisica
   - Ore sonno qualità
   - Frequenza cardiaca a riposo
   - Minuti meditazione
3. Algoritmo calcola "Life Score" (0-100)
4. Premium mensile varia ±30% in base a Life Score trend
5. Coaching personalizzato via push notification

**Formula Life Score:**
```
Life Score = (Activity * 0.3) + (Sleep * 0.25) + (Heart * 0.20) + 
             (Consistency * 0.15) + (Mindfulness * 0.10)
```

### 3. 🏡 IoT Preventive Coverage

**User Flow:**
1. Cliente installa sensori IoT:
   - Rilevatore perdite acqua (cucina/bagno)
   - Sensore fumo/CO
   - Termostato smart
   - Sensore apertura porte
2. Sensori inviano dati ogni 5 minuti via MQTT
3. AI rileva anomalie:
   - Temperatura < 2°C → Rischio tubature
   - Umidità > 80% → Rischio muffa
   - Perdita acqua → Alert immediato
4. App invia push + chiama cliente
5. Dispatch tecnico preventivo gratuito

**ROI Cliente:**
- Sconto 15% installando 3+ sensori
- Prevenzione 1 danno = risparmio €2000-5000

---

## 🔐 Sicurezza & Compliance

### Standard Implementati
- **GDPR Compliant**: Consenso esplicito, right to be forgotten
- **PCI DSS**: Pagamenti tokenizzati (Stripe)
- **OWASP Top 10**: Mitigazione vulnerabilità comuni
- **ISO 27001**: Information security management

### Misure Sicurezza
- Encryption at rest (AES-256)
- Encryption in transit (TLS 1.3)
- JWT tokens (15min expiry) + Refresh tokens
- Rate limiting (100 req/min per IP)
- API key rotation automatica
- Audit logging completo

---

## 📊 KPI & Metriche

### Business Metrics
- **Time to Settlement**: < 15 minuti (target)
- **Customer Satisfaction**: NPS > 70
- **Loss Ratio**: < 60% (vs 75% industry avg)
- **Customer Acquisition Cost**: -40% vs competitors
- **Retention Rate**: > 90% year-over-year

### Technical Metrics
- **API Response Time**: p95 < 200ms
- **System Uptime**: 99.9%
- **AI Model Accuracy**: > 92% damage detection
- **IoT Data Ingestion**: 10K events/sec
- **Mobile App Crash Rate**: < 0.1%

---

## 🗺️ Roadmap

### Phase 1 (Q1 2024) - MVP ✅
- [x] Architettura microservizi
- [x] User service + Auth
- [x] Claims AI basic (foto upload)
- [x] Web app MVP
- [x] Docker setup completo

### Phase 2 (Q2 2024) - Core Features
- [ ] AI Vision training (10K dataset)
- [ ] Wearable integration (Apple/Google)
- [ ] IoT gateway + 3 sensori pilota
- [ ] Mobile app iOS/Android
- [ ] Payment integration (Stripe)

### Phase 3 (Q3 2024) - Scale
- [ ] Kubernetes migration
- [ ] Load testing (10K concurrent users)
- [ ] ML model optimization
- [ ] Multi-language support (EN/IT/ES)
- [ ] Open API documentation

### Phase 4 (Q4 2024) - Advanced
- [ ] Fraud detection ML
- [ ] Blockchain per immutabilità claims
- [ ] Telematics integration (OBD-II)
- [ ] Voice assistant (Alexa/Google)
- [ ] White-label solution per partner

---

## 👥 Team & Contributi

### Team Ideale
- **Backend**: 3 developers (Node.js, Python, Go)
- **Frontend**: 2 developers (React/React Native)
- **ML Engineer**: 1 specialist (CV/NLP)
- **DevOps**: 1 engineer (Kubernetes/CI/CD)
- **Product Manager**: 1
- **UX/UI Designer**: 1

### Contribuire
```bash
# Fork repository
# Crea feature branch
git checkout -b feature/amazing-feature

# Commit changes
git commit -m 'Add amazing feature'

# Push to branch
git push origin feature/amazing-feature

# Open Pull Request
```

---

## 📄 Licenza

Progetto proprietario - © 2024 InsurTech360

---

## 📞 Supporto

- **Email**: support@insurtech360.com
- **Docs**: https://docs.insurtech360.com
- **Status**: https://status.insurtech360.com

---

**Built with ❤️ for the future of insurance**
