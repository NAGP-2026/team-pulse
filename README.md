# TeamPulse: Corporate Wellness and Team Engagement Platform

## Architecture Overview
TeamPulse is an enterprise-grade internal wellness and team engagement platform designed to help employees build healthy habits and compete in team challenges while strictly protecting personal data.

### Architecture Diagram
![Architecture Diagram](architecture_diagram.png)

---

## 1. Microservices Architecture (Session 1)
The backend consists of seven specialized microservices communicating via REST APIs and an event-driven bus (AWS EventBridge simulation):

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

## 3. Local Setup Guide (Deliverable 3)
To run the full stack locally:
```bash
docker-compose up --build
```
To run the frontend:
```bash
cd frontend && npm install && npm run dev
```

---

## 4. Deliverables
- **API Documentation**: [docs/openapi.yaml](docs/openapi.yaml)
- **User Walkthrough**: [WALKTHROUGH.md](WALKTHROUGH.md)
- **Cloud Deployment**: [CLOUD_DEPLOYMENT.md](CLOUD_DEPLOYMENT.md)
- **Demo Script**: [DEMO_SCRIPT.js](DEMO_SCRIPT.js)

