# TeamPulse: Comprehensive End-to-End Demo Script (AWS Console & Application Walkthrough)
# Duration: ~6-8 minutes
# Instructions: Follow this script step-by-step while recording your screen.

---

### [0:00 - 1:00] Introduction & Architecture Overview
* **Screen**: Open `README.md` or display `architecture_diagram.png`.
* **Script**:
  > "Hello everyone! Welcome to the case study demo for **TeamPulse**, an enterprise internal wellness and team engagement platform. 
  > 
  > Our primary business goal is to help employees build healthy habits and compete in cross-department challenges without exposing personal data. As illustrated in our architecture diagram, TeamPulse is built on a robust, multi-tier AWS cloud infrastructure featuring network isolation, containerized microservices, event-driven serverless automation, and a modular SvelteKit frontend."

---

### [1:00 - 3:45] Part 1: AWS Console Configuration Walkthrough (Session 3 Requirements)
* **Screen**: Open the **AWS Management Console** and click through each service.
* **Script**:
  > "Let's walk through our critical cloud components and their detailed configurations in the AWS Management Console:
  > 
  > 1. **Amazon S3**: First, in the **S3 Console**, we have our static frontend bucket (`teampulse-wellness-frontend-2026`) configured with static website hosting and public read policies for global distribution.
  > 2. **VPC & Subnets**: In the **VPC Console**, here is `teampulse-vpc` (`10.0.0.0/16`). Notice our strict network isolation: **Public Subnets** host our Application Load Balancer, **Private App Subnets** host our ECS workloads, and **Private Data Subnets** isolate our databases.
  > 3. **Application Load Balancer (ALB)**: In the **EC2 Load Balancers Console**, here is our internet-facing `teampulse-alb` sitting in public subnets, protected by `ALB-SG` and forwarding traffic securely via target group `teampulse-tg` to backend services in private subnets.
  > 4. **Amazon ECR & ECS**: In the **ECR Console**, we have our private container registries (`identity-service`, `habit-service`, `challenge-service`, `event-tracking-service`, `recommendation-service`). In the **ECS Console**, here is our `teampulse-cluster` running our containerized Fargate services under strict zero-trust security groups (`ECS-SG`).
  > 5. **Amazon RDS & DynamoDB**: In the **RDS Console**, `teampulse-rds-db` (PostgreSQL 15.4) manages relational transactional data securely in a private subnet. In the **DynamoDB Console**, our `teampulse-analytics-events` table handles high-throughput event logging for team analytics.
  > 6. **AWS EventBridge & Lambda**: In the **EventBridge Console**, our custom rule `teampulse-activity-trigger` listens for activity tracking events (`source: teampulse.event.tracking`) and asynchronously invokes our **AWS Lambda** function `teampulse-streak-calculator` to compute user streaks and award badges.
  > 7. **Amazon CloudWatch**: Finally, in the **CloudWatch Console**, our centralized log groups (`/ecs/teampulse-identity-task` and `/aws/lambda/teampulse-streak-calculator`) collect real-time operational events, container logs, and execution metrics."

---

### [3:45 - 6:15] Part 2: Running Application & User Flow (Session 2 & End-to-End Flow)
* **Screen**: Open your browser to `http://localhost:5173` (running your SvelteKit frontend).
* **Script**:
  > "Now let's examine the running application and walk through the user flow:
  > 
  > 1. **Dashboard & Runes**: Upon signing in, the frontend renders personal wellness goals and team progress widgets using **Svelte 5 runes** (`$state`, `$derived`) for fine-grained reactivity.
  > 2. **Logging Activity (Steps 3 & 4)**: When an employee clicks **'+ Log Activity'** on their habit card (for example, Daily Hydration), the **Event Tracking Service** captures the completion event, updates their streak (`🔥 7-day streak`), and publishes the event to our event bus.
  > 3. **Challenges & Reactive Controls**: If we navigate to the **Challenges** page, we can use the **reactive search and filter controls** to instantly filter challenges by activity type or status, and click **'Join Challenge'** to participate in team competitions.
  > 4. **Manager Privacy Safeguards (Step 7)**: If we switch our user role in the top-right header to **Manager** and view **Analytics**, notice that managers see **strictly aggregated departmental trends** (participation rate, total step counts, weekly engagement scores) while individual personal wellness logs remain completely private."

---

### [6:15 - 6:45] Conclusion & Verification
* **Screen**: Open your terminal and run `npm test`.
* **Script**:
  > "To guarantee operational readiness, we can execute our automated end-to-end verification suite (`npm test`), which successfully validates microservice health checks, RBAC boundaries, and event-bus integrations.
  > 
  > TeamPulse successfully delivers a secure, scalable, and privacy-first corporate wellness platform. Thank you for watching!"
