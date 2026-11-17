# TeamPulse: Corporate Wellness and Team Engagement Platform - Architecture & Design

## Executive Summary
TeamPulse is an enterprise-grade internal wellness and team engagement platform designed to help employees build healthy habits and participate in team challenges while strictly protecting personal privacy through role-based access control (RBAC), data aggregation, and network isolation.

---

## Session 1: Microservices Design
The backend is decomposed into six specialized microservices communicating via REST APIs and an event-driven message bus (simulating AWS EventBridge):

1. **Identity Service (`/services/identity`)**
   - **Port**: 4001
   - **Responsibilities**: Employee authentication (JWT), role-based access control (Employee, Manager, Admin).
   - **Data Store**: RDS (PostgreSQL) - Users & Roles table.

2. **Habit Service (`/services/habit`)**
   - **Port**: 4002
   - **Responsibilities**: Management of team-shared and private wellness goals (hydration, meditation, steps, workouts).
   - **Data Store**: RDS (PostgreSQL) - Habits table.

3. **Challenge Service (`/services/challenge`)**
   - **Port**: 4003
   - **Responsibilities**: Team competitions, active challenge definitions, leaderboard rankings, and badge assignment rules.
   - **Data Store**: RDS (PostgreSQL) - Challenges & Leaderboards tables.

4. **Event Tracking Service (`/services/event-tracking`)**
   - **Port**: 4004
   - **Responsibilities**: Captures activity completion events, updates streak counters, and persists event logs.
   - **Data Store**: RDS (PostgreSQL) - Activity Events table. Publishes events to EventBridge.

5. **Insight Service (`/services/insight`)**
   - **Port**: 4005
   - **Responsibilities**: Aggregates team and individual analytics. **Privacy constraint**: Managers view only aggregated department/team trends, never raw personal wellness journals.
   - **Data Store**: DynamoDB - Aggregated analytics metrics.

6. **Notification Service (`/services/notification`)**
   - **Port**: 4006
   - **Responsibilities**: Dispatches reminders, challenge updates, and milestone achievement messages (Email/Push/In-app).

---

## Session 2: Frontend Design (SvelteKit)
Built with **Svelte 5** leveraging **Runes** (`$state`, `$derived`, `$props`) for fine-grained reactivity.

- **File-based Routes (`/frontend/src/routes`)**:
  - `/` - Landing & Dashboard overview.
  - `/challenges` - Active challenges, joining workflows, team competition view.
  - `/habits` - Personal and team wellness goal management.
  - `/analytics` - Trend charts and aggregated team insights.
  - `/admin` - Role-based administrative controls.
- **Reusable Components (`/frontend/src/lib/components`)**:
  - `LeaderboardTable.svelte` - Ranked user/team performance table with search & filter.
  - `ProgressRing.svelte` - Circular SVG progress indicator for daily/weekly goals.
  - `ProgressCard.svelte` - Metric summary card with streak indicators.
  - `TrendChart.svelte` - Activity trend visualization.
  - `SearchFilter.svelte` - Reactive filtering by activity type, status, and date range.

---

## Session 3: AWS Deployment & Security Architecture
- **Networking**: Custom VPC with public subnets (ALB, NAT Gateway), private application subnets (ECS Fargate microservices), and private isolated data subnets (RDS PostgreSQL, DynamoDB VPC endpoints).
- **Compute & Containers**: Amazon ECS on AWS Fargate with Auto Scaling. Amazon ECR for private container image registries.
- **Storage**: Amazon S3 + CloudFront for globally distributed, low-latency SvelteKit frontend hosting. Amazon RDS for transactional relational data; Amazon DynamoDB for high-throughput event logging and analytics.
- **Event-Driven Automation**: Amazon EventBridge routing events to AWS Lambda for asynchronous streak calculation, badge awarding, and challenge updates.
- **Security & Compliance**: AWS Secrets Manager for DB credentials and API keys. IAM roles adhering to least privilege. Security Groups & NACLs enforcing strict ingress/egress boundaries. TLS 1.3 encryption in transit and AES-256 at rest.
- **Observability**: Amazon CloudWatch for centralized container logs, custom metrics, and operational alarms (latency, API failure rates, queue depth).
