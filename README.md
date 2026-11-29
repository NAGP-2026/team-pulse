# TeamPulse: Corporate Wellness and Team Engagement Platform

## Architecture Overview
TeamPulse is an enterprise-grade internal wellness and team engagement platform designed to help employees build healthy habits and compete in team challenges while strictly protecting personal data.

### Architecture Diagram
![Architecture Diagram](architecture_diagram.png)

---

## 🔗 Quick Links & Submissions
- **GitHub Repository**: [https://github.com/NAGP-2026/team-pulse](https://github.com/NAGP-2026/team-pulse)
- **Demo Video Recording (Google Drive)**: https://drive.google.com/file/d/1_-ylvL43Ac6W4oP-WCPx2ZOX243z1efj/view?usp=sharing

---

## 1. Microservices Architecture (Session 1)
The backend consists of seven specialized microservices communicating via REST APIs and an event-driven bus (AWS EventBridge):

1. **Identity Service** (Port 4001): Authentication (JWT) and role-based access control.
2. **Habit Service** (Port 4002): Team-shared and private wellness goals.
3. **Challenge Service** (Port 4003): Team competitions and leaderboard rankings.
4. **Event Tracking Service** (Port 4004): Activity logging & event publishing.
5. **Insight Service** (Port 4005): Aggregated team analytics (manager privacy insulation).
6. **Notification Service** (Port 4006): Reminders and milestone messages.
7. **Recommendation Service** (Port 4007): AI-driven personalized wellness timing recommendations.

---

## 2. Frontend Design (Session 2)
Built with **SvelteKit** and **Svelte 5 Runes** for reactive state management.
- **Routes**: `/`, `/challenges`, `/habits`, `/analytics`, `/admin`.
- **UI Components**: Leaderboards, Progress Rings, Progress Cards, Trend Charts, Search/Filter.

---

## 3. Cloud Deployment & AWS Architecture (Session 3)
- **Amazon S3**: Frontend static website hosting and global distribution.
- **Amazon VPC**: Custom VPC with public subnets (ALB), private app subnets (ECS Fargate microservices), and private data subnets (RDS & DynamoDB).
- **Amazon ECS & ECR**: ECS Cluster (`teampulse-cluster`) and Private ECR Repositories for containerized microservices.
- **Amazon RDS & DynamoDB**: RDS PostgreSQL for transactional data and DynamoDB for high-throughput analytics.
- **AWS EventBridge & Lambda**: Event-driven automation for asynchronous streak calculations (`teampulse-streak-calculator`).
- **Amazon CloudWatch**: Centralized logging and operational metrics.

---

## 4. Local Setup Guide (Deliverable 3)
To run the full stack locally:
```bash
docker-compose up --build
```
To run the frontend:
```bash
cd frontend && npm install && npm run dev
```

---

## 5. Deliverables
- **API Documentation**: [docs/openapi.yaml](docs/openapi.yaml)
- **User Walkthrough**: [WALKTHROUGH.md](WALKTHROUGH.md)
- **Cloud Deployment**: [CLOUD_DEPLOYMENT.md](CLOUD_DEPLOYMENT.md)
- **Demo Script**: [DEMO_SCRIPT.js](DEMO_SCRIPT.js)



