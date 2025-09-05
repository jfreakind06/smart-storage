# Smart Storage UAE 🏢📦

**A complete digital storage management platform for the UAE market**

[![CI/CD](https://github.com/yourusername/smart-storage-uae/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/yourusername/smart-storage-uae/actions/workflows/ci-cd.yml)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/Node-18+-green.svg)](https://nodejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org)

## 🚀 Overview

Smart Storage UAE is a comprehensive storage management platform that connects customers with secure storage solutions. The platform includes real-time tracking, driver management, and administrative dashboards.

### ✨ Key Features

- **📱 Customer Mobile App**: Book storage, track items, manage deliveries
- **🚛 Driver App**: Route optimization, barcode scanning, earnings tracking
- **🖥️ Admin Dashboard**: Live monitoring, user management, analytics
- **⚡ Real-time Updates**: WebSocket-powered live tracking and notifications
- **🔐 Secure Authentication**: JWT-based auth with OTP verification
- **📊 Analytics**: Comprehensive reporting and KPI tracking
- **🌐 Multi-platform**: Web applications optimized for mobile and desktop

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│  Customer App   │    │   Driver App    │    │  Admin Dashboard│
│   (Next.js)     │    │   (Next.js)     │    │   (Next.js)     │
│   Port 3001     │    │   Port 3003     │    │   Port 3002     │
└─────────┬───────┘    └─────────┬───────┘    └─────────┬───────┘
          │                      │                      │
          └──────────────────────┼──────────────────────┘
                                 │
                    ┌─────────────┴───────────┐
                    │     NestJS API          │
                    │   WebSocket Server      │
                    │     Port 3000           │
                    └─────────────┬───────────┘
                                 │
          ┌──────────────────────┼──────────────────────┐
          │                      │                      │
    ┌─────▼─────┐         ┌──────▼──────┐        ┌──────▼──────┐
    │PostgreSQL │         │    Redis    │        │   AWS S3    │
    │ Database  │         │   Cache     │        │  Storage    │
    └───────────┘         └─────────────┘        └─────────────┘
```

## 🛠️ Tech Stack

### Backend
- **NestJS** - Node.js framework with TypeScript
- **TypeORM** - Database ORM with PostgreSQL
- **Socket.IO** - Real-time WebSocket communication
- **JWT** - Authentication and authorization
- **Redis** - Caching and session management

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Socket.IO Client** - Real-time client connections

### Infrastructure
- **Docker** - Containerization
- **GitHub Actions** - CI/CD pipeline
- **AWS** - Cloud infrastructure (RDS, S3, ElastiCache)
- **Nginx** - Reverse proxy and load balancing

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Redis 7+
- Docker (optional)

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/smart-storage-uae.git
cd smart-storage-uae
```

### 2. Environment Setup
```bash
# Copy environment template
cp .env.example .env

# Edit environment variables
nano .env
```

### 3. Database Setup
```bash
# Start PostgreSQL and Redis with Docker
docker-compose up -d postgres redis

# Or install locally and create database
createdb smartstorage
```

### 4. Install Dependencies
```bash
# API Backend
cd smart-storage-api
npm install

# Customer Web App
cd ../smart-storage-web
npm install

# Admin Dashboard
cd ../smart-storage-admin
npm install

# Driver App
cd ../smart-storage-driver
npm install
```

### 5. Start Development Servers

**Terminal 1 - API Backend:**
```bash
cd smart-storage-api
npm run start:dev
```

**Terminal 2 - Customer App:**
```bash
cd smart-storage-web
npm run dev
```

**Terminal 3 - Admin Dashboard:**
```bash
cd smart-storage-admin
npm run dev
```

**Terminal 4 - Driver App:**
```bash
cd smart-storage-driver
npm run dev
```

### 6. Access Applications
- 🔗 **API Backend**: http://localhost:3000
- 📱 **Customer App**: http://localhost:3001
- 🖥️ **Admin Dashboard**: http://localhost:3002
- 🚛 **Driver App**: http://localhost:3003

## 🐳 Docker Deployment

### Development with Docker Compose
```bash
# Build and start all services
docker-compose up --build

# Start in background
docker-compose up -d --build

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

### Production Deployment
```bash
# Build production images
docker-compose -f docker-compose.prod.yml build

# Deploy to production
docker-compose -f docker-compose.prod.yml up -d
```

## 📋 Available Scripts

### API Backend (`smart-storage-api/`)
```bash
npm run start:dev      # Development server with hot reload
npm run start:debug    # Debug mode
npm run build          # Production build
npm run start:prod     # Production server
npm run test           # Unit tests
npm run test:e2e       # End-to-end tests
npm run lint           # ESLint
npm run format         # Prettier formatting
```

### Web Applications (`smart-storage-web/`, `smart-storage-admin/`, `smart-storage-driver/`)
```bash
npm run dev            # Development server
npm run build          # Production build
npm run start          # Production server
npm run lint           # ESLint
npm run type-check     # TypeScript checking
```

## 🔧 Configuration

### Environment Variables
Key environment variables you need to configure:

```bash
# Database
DATABASE_HOST=your-postgres-host
DATABASE_PASSWORD=your-secure-password

# JWT Security
JWT_SECRET=your-super-secure-jwt-secret

# AWS Services
AWS_ACCESS_KEY_ID=your-aws-key
AWS_SECRET_ACCESS_KEY=your-aws-secret
S3_BUCKET_NAME=your-s3-bucket

# Redis
REDIS_HOST=your-redis-host
REDIS_PASSWORD=your-redis-password

# Email (for OTP)
SMTP_HOST=smtp.gmail.com
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

See `.env.example` for complete configuration options.

## 📊 Features in Detail

### Customer Features
- 🔐 OTP-based authentication
- 📦 Create and manage storage orders
- 📱 Real-time order tracking
- 💰 Payment integration with Stripe
- 📸 Photo upload for items
- 📞 Customer support chat

### Driver Features
- 🚛 Route optimization
- 📱 Barcode scanning
- 📍 GPS location tracking
- 💰 Earnings dashboard
- ⏰ Performance metrics
- 📋 Proof of delivery

### Admin Features
- 📊 Live dashboard with KPIs
- 👥 User management
- 📈 Analytics and reporting
- 🚛 Driver assignment
- 💬 Customer support tools
- 🔧 System monitoring

### Real-time Features
- ⚡ Live order status updates
- 📍 Driver location tracking
- 🔔 Push notifications
- 💬 Real-time messaging
- 📊 Live dashboard updates

## 🧪 Testing

### Unit Tests
```bash
cd smart-storage-api
npm run test
```

### End-to-End Tests
```bash
cd smart-storage-api
npm run test:e2e
```

### Frontend Testing
```bash
cd smart-storage-web
npm run test
```

## 🚀 Deployment

### GitHub Actions CI/CD
The repository includes automated CI/CD pipeline:

1. **Testing**: Runs unit and e2e tests
2. **Building**: Creates Docker images
3. **Security**: Vulnerability scanning
4. **Deployment**: Deploys to production

### Manual Deployment
```bash
# Build production images
docker-compose build

# Deploy to AWS/DigitalOcean/etc
# Upload images to registry
# Update production servers
```

## 📈 Monitoring & Logging

### Health Checks
- API: `GET /health`
- Database connectivity
- Redis connectivity
- External service status

### Logging
- Structured logging with Winston
- Error tracking
- Performance monitoring
- User activity logs

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Write tests for new features
- Update documentation
- Follow commit message conventions

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

- 📧 Email: support@smartstorage.ae
- 💬 Slack: [Smart Storage Team](https://smartstorage.slack.com)
- 📚 Documentation: [Wiki](https://github.com/yourusername/smart-storage-uae/wiki)

## 🗺️ Roadmap

- [ ] Mobile app (React Native)
- [ ] WhatsApp integration
- [ ] Advanced analytics
- [ ] Multi-language support
- [ ] Payment gateway integration
- [ ] Third-party logistics integration

---

**Made with ❤️ in the UAE** 🇦🇪