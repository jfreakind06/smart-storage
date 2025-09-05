# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Structure

Smart Storage UAE is a multi-service application consisting of:

- **`smart-storage-api/`** - NestJS API backend with TypeORM, JWT auth, and SQLite database
- **`smart-storage-app/`** - Frontend application (structure to be determined)
- **`smart-storage-admin/`** - Admin panel application (structure to be determined)  
- **`infrastructure/`** - AWS Terraform configurations for deployment
- **`src/`** - Appears to be legacy or shared code (boxes/, users/ directories)

## Development Commands

### API Development (smart-storage-api/)
```bash
cd smart-storage-api
npm install
npm run start:dev          # Start development server with hot reload
npm run start:debug        # Start with debugging enabled
npm run build              # Build for production
npm run start:prod         # Run production build
```

## Architecture Overview

### Backend API (NestJS)
- **Framework**: NestJS with TypeScript
- **Database**: SQLite (development), PostgreSQL (production via Terraform)
- **ORM**: TypeORM with entities for User and Box
- **Authentication**: JWT-based auth with magic link/OTP system
- **Key Features**:
  - User management with role-based access (customer role by default)
  - Box tracking system with barcode and status management
  - AWS S3 integration for file storage
  - Stripe integration for payments
  - Redis for caching (configured in infrastructure)

### Core Entities
- **User**: UUID-based users with email, name, role, and timestamps
- **Box**: UUID-based boxes with barcode, userId reference, status tracking

### Infrastructure (Terraform)
- **Provider**: AWS with modular Terraform configuration
- **Environment**: Development environment in `infrastructure/terraform/environments/dev/`
- **Resources**: VPC, RDS (PostgreSQL), Redis, S3, security groups
- **Management**: Infrastructure as Code with state management

### Authentication Flow
1. Magic link/OTP sent to user email or phone
2. 6-digit OTP verification (currently accepts any 6-digit code in development)
3. JWT token generation with user claims
4. Automatic user creation on first login

## Key File Locations

- Main API entry: `smart-storage-api/src/main.ts`
- App configuration: `smart-storage-api/src/app.module.ts`
- User entity: `smart-storage-api/src/users/user.entity.ts`
- Box entity: `smart-storage-api/src/boxes/box.entity.ts`
- Auth service: `smart-storage-api/src/auth/auth.service.ts`
- Terraform main: `infrastructure/terraform/environments/dev/main.tf`

## Development Notes

- API runs on port 3000 by default
- CORS enabled for all origins in development
- Global validation pipe enabled with whitelist and transform
- Database synchronization enabled in development
- Uses SQLite locally, PostgreSQL in AWS
- Infrastructure tagged for free tier AWS usage

## 🚀 Project Progress Tracker

### ✅ COMPLETED (Weeks 1-6)
- [x] **AWS Infrastructure Deployed** - VPC, RDS PostgreSQL, Redis, S3, EC2 ready
- [x] **NestJS API Complete** - Full authentication, box management, JWT guards
  - [x] Auth endpoints: send-otp, verify-otp, profile
  - [x] Box CRUD: create, read, update status
  - [x] JWT authentication with guards and validation
  - [x] TypeORM entities with proper relationships
  - [x] Input validation with class-validator
- [x] **Customer Mobile Web App** - Production-ready PWA
  - [x] Authentication flow with real API integration
  - [x] Dashboard with stats and quick actions  
  - [x] Box management interface
  - [x] Profile management with logout
  - [x] Responsive mobile-first design
  - [x] Error handling and loading states
- [x] **Admin Dashboard** - Complete management interface
  - [x] Admin authentication system
  - [x] Dashboard with KPIs and analytics
  - [x] Order management with search/filter
  - [x] User management (customers/drivers)
  - [x] Performance metrics and reporting
  - [x] Responsive design for desktop/mobile
- [x] **Driver Mobile Web App** - Complete driver portal
  - [x] Driver authentication system with mock login
  - [x] Driver dashboard with performance stats
  - [x] Route management with optimized stops
  - [x] Barcode scanning interface with simulation
  - [x] Order status management and updates
  - [x] Earnings tracking and performance metrics
  - [x] Mobile-first responsive design
- [x] **Real-Time Features** - Complete WebSocket implementation
  - [x] WebSocket server with Socket.IO in NestJS API
  - [x] Real-time order status updates across all apps
  - [x] Live driver location tracking with GPS simulation
  - [x] Push notifications system for customers
  - [x] Real-time admin dashboard with live stats
  - [x] WebSocket client connections in all applications
  - [x] Live user connection monitoring
  - [x] Order room management for targeted updates

**Live Applications:**
- 🔗 **API Backend**: http://localhost:3000 (NestJS with WebSocket support)
- 📱 **Customer Web App**: http://localhost:3001 (PWA with real-time notifications)
- 🖥️ **Admin Dashboard**: http://localhost:3002 (Live monitoring interface)
- 🚛 **Driver Web App**: http://localhost:3002 (Real-time location tracking)

**Infrastructure Status:**
- Database: `smartstorage-db-dev.c0fs2c24m6jx.us-east-1.rds.amazonaws.com:5432`
- Redis: `smartstorage-redis-dev.iqrxgy.0001.use1.cache.amazonaws.com`
- S3 Bucket: `smartstorage-photos-dev-zk9ljg`
- VPC: `vpc-08beca32c2f3dcccd`

### 🔄 CURRENT PHASE: Week 7-8 - Production Features & Integrations
**Next Priority: Production integrations (Stripe, WhatsApp, Real-time features)**

### 📋 UPCOMING TASKS

#### Week 4-5: Admin Dashboard & API
- [ ] **Complete API Endpoints**
  - [ ] Auth endpoints (send-otp, verify-otp, profile) 
  - [ ] Box CRUD endpoints with status management
  - [ ] Photo upload endpoints with S3 integration
  - [ ] Order management endpoints
  - [ ] User management for admin

- [ ] **Admin Dashboard (React/Next.js)**
  - [ ] Admin authentication
  - [ ] Order management interface
  - [ ] Warehouse visualization
  - [ ] Customer management
  - [ ] Analytics and reporting
  - [ ] Driver assignment interface

#### Week 5-6: Driver App & Integrations
- [ ] **Driver Mobile App (React Native)**
  - [ ] Driver authentication
  - [ ] Route optimization
  - [ ] Barcode scanning
  - [ ] Proof of delivery
  - [ ] Order status updates

- [ ] **Backend Enhancements**
  - [ ] Real-time WebSocket connections
  - [ ] WhatsApp integration for notifications
  - [ ] Advanced Stripe integration
  - [ ] Photo processing and optimization

#### Week 7-8: Production Readiness
- [ ] **CI/CD Setup**
  - [ ] GitHub Actions for API deployment
  - [ ] Mobile app build pipelines
  - [ ] Automated testing

- [ ] **Performance & Security**
  - [ ] Load testing
  - [ ] Security audit
  - [ ] Performance optimization

#### Week 9-11: Launch Preparation
- [ ] **Testing & QA**
  - [ ] End-to-end testing
  - [ ] User acceptance testing
  - [ ] Pilot customer onboarding

### 🔧 Technical Debt & Improvements
- [ ] Replace SQLite with PostgreSQL connection in development
- [ ] Add comprehensive error handling
- [ ] Implement proper logging
- [ ] Add API documentation (Swagger)
- [ ] Set up monitoring and alerts

### 📱 Application Architecture Plan

#### Customer App Features
1. **Authentication**: Magic link + OTP
2. **Box Management**: Create orders, upload photos, track status
3. **Payments**: Stripe integration for subscriptions/one-time
4. **Notifications**: Push + WhatsApp updates
5. **Profile**: Account management, order history

#### Admin Dashboard Features  
1. **Order Management**: View all orders, assign drivers
2. **Warehouse**: Visual box locations, inventory management
3. **Analytics**: Revenue, utilization, customer metrics
4. **Customer Support**: Chat, issue resolution
5. **Driver Management**: Assignments, performance tracking

#### Driver App Features
1. **Route Management**: Optimized pickup/delivery routes
2. **Scanning**: Barcode scanner for box identification
3. **Proof of Delivery**: Photos, signatures, customer confirmation
4. **Communication**: Chat with customers and admin
5. **Earnings**: Track deliveries and payments

## 🎯 Current Session Context

**Last Updated:** Current session  
**Current Focus:** Customer Mobile App ✅ COMPLETE - Ready for Admin Dashboard or Driver App
**Infrastructure Status:** ✅ Deployed and operational
**API Status:** ✅ Basic foundation complete, needs auth/box endpoints
**Mobile App Status:** ✅ Complete React Native customer app with authentication

## 📱 Mobile App Features Completed

### Authentication Flow ✅
- Login screen with phone number OR email input
- OTP verification with 6-digit auto-focus input
- Resend OTP functionality with 60-second timer  
- JWT token storage in AsyncStorage
- Automatic navigation between auth states

### App Structure ✅
- AuthProvider context for global auth state
- React Navigation with Auth + Main stacks
- Bottom tab navigation (Home, My Boxes, Profile)
- Loading states and error handling
- TypeScript integration throughout

### API Integration ✅  
- Axios service with interceptors
- Automatic JWT token attachment
- 401 logout handling
- API endpoints for auth, boxes, profile
- Error handling with user-friendly alerts

### Ready for Next Steps
1. **Complete API endpoints** - Build the actual NestJS routes the mobile app is calling
2. **Admin Dashboard** - Build React/Next.js admin interface
3. **Driver App** - Build second React Native app for drivers