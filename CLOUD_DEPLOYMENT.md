# TeamPulse: Cloud Deployment & AWS Console Documentation

This document provides step-by-step instructions for deploying TeamPulse to AWS and configuring the cloud management console for the demo recording.

---

## 1. Network Architecture Diagram
![TeamPulse Architecture Diagram](./architecture_diagram.png)

---

## 2. AWS Console Configuration Steps (For Demo Recording)

### Step A: Amazon VPC Console
1. Navigate to **VPC Console** -> **Your VPCs**.
2. Show `teampulse-vpc` (`10.0.0.0/16`).
3. Click **Subnets** to highlight the separation between public subnets (ALB), private app subnets (ECS Fargate microservices), and private data subnets (RDS / DynamoDB).

### Step B: Amazon ECS & ECR Console
1. Navigate to **Elastic Container Service (ECS)** -> **Clusters**.
2. Show `teampulse-cluster` running the 7 Fargate microservices tasks.
3. Navigate to **Elastic Container Registry (ECR)** to show private container repositories for secure image storage.

### Step C: Amazon RDS & DynamoDB Console
1. Navigate to **RDS Console** -> **Databases**.
2. Show `teampulse-rds-db` (PostgreSQL 15.4) running in private subnets with encryption at rest enabled.
3. Navigate to **DynamoDB Console** -> **Tables**.
4. Show `teampulse-analytics-events` handling high-throughput event logs.

### Step D: AWS EventBridge & Lambda Console
1. Navigate to **EventBridge** -> **Rules**. Show event bus routing activity completion events.
2. Navigate to **Lambda Console** -> **Functions**. Show `teampulse-streak-calculator` handling asynchronous streak and badge logic.

### Step E: Amazon CloudWatch Console
1. Navigate to **CloudWatch** -> **Log groups**. Show centralized log streams from ECS Fargate containers.
2. Show CloudWatch metrics and alarms configured for API latency and error rates.
