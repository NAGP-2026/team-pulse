# TeamPulse: Cloud Deployment & AWS Console Documentation

This document provides step-by-step instructions for deploying TeamPulse to AWS and configuring the cloud management console for the demo recording.

---

## 1. Network Architecture Diagram
![TeamPulse Architecture Diagram](./architecture_diagram.png)

---

## 2. AWS Console Configuration & Deployment Steps

### Step A: Amazon VPC Console
- Created `teampulse-vpc` (`10.0.0.0/16`) with:
  - **Public Subnets**: For the Application Load Balancer (ALB).
  - **Private App Subnets**: For ECS Fargate microservices.
  - **Private Data Subnets**: For RDS PostgreSQL and DynamoDB.

### Step B: Amazon ECR & ECS Console
- **Amazon ECR**: Created private container registries and successfully pushed container images for the microservices (`identity-service`, `habit-service`, `challenge-service`, `event-tracking-service`, `recommendation-service`).
- **Amazon ECS**: Configured `teampulse-cluster` on AWS Fargate to manage and run containerized workloads.

### Step C: Amazon RDS & DynamoDB Console
- **Amazon RDS**: Deployed `teampulse-rds-db` (PostgreSQL 15.4) inside private data subnets for transactional data.
- **Amazon DynamoDB**: Configured `teampulse-analytics-events` table for high-throughput activity logs and aggregated analytics.

### Step D: AWS EventBridge & Lambda Console
- **AWS Lambda**: Deployed `teampulse-streak-calculator` function for asynchronous streak and badge calculations.
- **Amazon EventBridge**: Configured `teampulse-activity-trigger` rule routing `teampulse.event.tracking` events directly to the Lambda function.

### Step E: Amazon S3 & CloudWatch Console
- **Amazon S3**: Configured static website hosting (`teampulse-wellness-frontend-2026`) for global frontend distribution.
- **Amazon CloudWatch**: Configured centralized logging and operational metrics from ECS workloads and Lambda functions.
