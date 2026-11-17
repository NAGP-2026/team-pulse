# TeamPulse: Corporate Wellness and Team Engagement Platform

## Architecture Overview & Deliverables
TeamPulse is an enterprise-grade internal wellness and team engagement platform designed to help employees build healthy habits and compete in team challenges without exposing personal data broadly across the organization.

This repository satisfies all requirements for **Case Study 2**, including microservices decomposition, SvelteKit frontend modularity, AWS cloud security, and the **Recommendation Microservice**.

---

## 1. Microservices Architecture (Session 1)
The backend consists of seven specialized microservices communicating via REST APIs and an event-driven bus (AWS EventBridge simulation):

1. **Identity Service (`/services/identity`)** - Port 4001: Authentication (JWT) and role-based access control.
2. **Habit Service (`/services/habit`)** - Port 4002: Team-shared and private wellness goals.
3. **Challenge Service (`/services/challenge`)** - Port 4003: Team competitions and leaderboard rankings.
4. **Event Tracking Service (`/services/event-tracking`)** - Port 4004: Activity completion and streak updates.
5. **Insight Service (`/services/insight`)** - Port 4005: Aggregated team analytics (manager privacy insulation).
6. **Notification Service (`/services/notification`)** - Port 4006: Reminders and milestone messages.
7. **Recommendation Service (`/services/recommendation`)** - Port 4007: AI-driven personalized wellness timing recommendations.

---

## 2. Frontend Architecture (Session 2)
- Built with **SvelteKit** and **Svelte 5 Runes** (`$state`, `$derived`).
- File-based routing (`/`, `/challenges`, `/habits`, `/analytics`, `/admin`).
- Reusable components (`ProgressRing`, `ProgressCard`, `LeaderboardTable`, `TrendChart`, `SearchFilter`).

---

## 3. Local Setup Guide with Docker Compose (Deliverable 3)
To run the entire microservices backend locally using Docker Compose:

```bash
# 1. Clone or open the repository root
cd Case_Study_2_Corporate_Wellness_and_Team_Engagement_Platform

# 2. Build and start all 7 microservices with Docker Compose
docker-compose up --build
```

To run the SvelteKit frontend locally:
```bash
cd frontend
npm install
npm run dev
```

---

## 4. API Documentation (Deliverable 4)
OpenAPI 3.0 specification is available at `docs/openapi.yaml`.

---

## 5. End-to-End User Walkthrough (Deliverable 5)
Detailed scenario available in `WALKTHROUGH.md` (covers login, habit creation, activity logging, analytics privacy, and recommendation acceptance).

---

## 6. Cloud Deployment & Architecture Diagram (Deliverables 6, 7, 8)
- Network architecture diagram and AWS Console deployment steps are fully documented in `CLOUD_DEPLOYMENT.md`.
- Infrastructure as Code (Terraform) is located in `infrastructure/terraform/`.
