# TeamPulse: Cloud Deployment Documentation & Console Screenshots Guide

This document serves as the formal **Cloud Deployment Documentation (Deliverable 7)**, mapping out the required AWS console screenshots and operational configurations for the TeamPulse platform.

---

## 1. Amazon S3 Frontend Hosting
- **Console Path**: S3 -> Buckets -> `teampulse-wellness-frontend-2026`
- **Configuration**: Static website hosting enabled, public read bucket policy applied for global distribution.
- <img width="874" height="526" alt="image" src="https://github.com/user-attachments/assets/81f94780-1959-49d9-aa8f-f5c547af1091" />


---

## 2. VPC Network Segmentation & Security Boundaries
- **Console Path**: VPC -> Your VPCs -> `teampulse-vpc` (10.0.0.0/16)
- **Configuration**: Isolated network segments containing Public Subnets (ALB), Private App Subnets (ECS Fargate), and Private Data Subnets (RDS/DynamoDB).
- **[Insert Screenshot of VPC Subnets & Security Groups (ALB-SG, ECS-SG, RDS-SG) Here]**

---

## 3. Application Load Balancer (ALB)
- **Console Path**: EC2 -> Load Balancers -> `teampulse-alb`
- **Configuration**: Internet-facing ALB in public subnets routing traffic securely to backend services in private app subnets.
- **[Insert Screenshot of ALB Details & Target Groups Here]**

---

## 4. Amazon ECR & ECS Fargate
- **Console Path**: ECR -> Private Repositories & ECS -> Clusters -> `teampulse-cluster`
- **Configuration**: Private container image repositories (`teampulse/identity-service`, etc.) and ECS Fargate running active microservice tasks.
- **[Insert Screenshot of ECR Repositories & ECS Running Tasks Here]**

---

## 5. Amazon RDS & DynamoDB
- **Console Path**: RDS -> Databases (`teampulse-rds-db`) & DynamoDB -> Tables (`teampulse-analytics-events`)
- **Configuration**: RDS PostgreSQL in private data subnets for transactional data; DynamoDB for high-throughput event analytics.
- **[Insert Screenshot of RDS Database Details & DynamoDB Table Items Here]**

---

## 6. AWS EventBridge & Lambda Automation
- **Console Path**: Lambda -> Functions (`teampulse-streak-calculator`) & EventBridge -> Rules (`teampulse-activity-trigger`)
- **Configuration**: Asynchronous event-driven workflow calculating streaks and updating badges.
- **[Insert Screenshot of Lambda Function & EventBridge Rule Pattern Here]**

---

## 7. Amazon CloudWatch Centralized Logging
- **Console Path**: CloudWatch -> Logs -> Log groups
- **Configuration**: Centralized log collection streams from ECS workloads (`/ecs/teampulse-identity-task`) and Lambda functions (`/aws/lambda/teampulse-streak-calculator`).
- **[Insert Screenshot of CloudWatch Log Groups & Log Streams Here]**
