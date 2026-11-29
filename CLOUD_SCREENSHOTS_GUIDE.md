# TeamPulse: Cloud Deployment Documentation & Console Screenshots Guide

This document serves as the formal **Cloud Deployment Documentation (Deliverable 7)**, mapping out the required AWS console screenshots and operational configurations for the TeamPulse platform.

---

## 1. Amazon S3 Frontend Hosting
- **Console Path**: S3 -> Buckets -> `teampulse-wellness-frontend-2026`
- **Configuration**: Static website hosting enabled, public read bucket policy applied for global distribution.
- <img width="874" height="526" alt="image" src="https://github.com/user-attachments/assets/81f94780-1959-49d9-aa8f-f5c547af1091" />
- <img width="940" height="373" alt="image" src="https://github.com/user-attachments/assets/41d849e6-5d29-4e99-9849-fdb52807e706" />



---

## 2. VPC Network Segmentation & Security Boundaries
- **Console Path**: VPC -> Your VPCs -> `teampulse-vpc` (10.0.0.0/16)
- **Configuration**: Isolated network segments containing Public Subnets (ALB), Private App Subnets (ECS Fargate), and Private Data Subnets (RDS/DynamoDB).
- <img width="940" height="307" alt="image" src="https://github.com/user-attachments/assets/7b34645b-c644-474d-9da0-b7b218cf3ca4" />
- <img width="939" height="391" alt="image" src="https://github.com/user-attachments/assets/caa3ce28-7469-401d-9a68-51172dab4e9e" />



---

## 3. Application Load Balancer (ALB)
- **Console Path**: EC2 -> Load Balancers -> `teampulse-alb`
- **Configuration**: Internet-facing ALB in public subnets routing traffic securely to backend services in private app subnets.
- <img width="1484" height="793" alt="image" src="https://github.com/user-attachments/assets/f5cf0e73-f088-421a-a602-9b2a451aa94e" />


---

## 4. Amazon ECR & ECS Fargate
- **Console Path**: ECR -> Private Repositories & ECS -> Clusters -> `teampulse-cluster`
- **Configuration**: Private container image repositories (`teampulse/identity-service`, etc.) and ECS Fargate running active microservice tasks.
- <img width="940" height="368" alt="image" src="https://github.com/user-attachments/assets/f6d9a425-74fc-4570-8455-2264656fe786" />
- <img width="940" height="239" alt="image" src="https://github.com/user-attachments/assets/096b1c3e-0134-4e4b-98b7-435d7121d08e" />
- <img width="940" height="390" alt="image" src="https://github.com/user-attachments/assets/66c30b44-2e7a-4d08-965b-036c51f26fac" />




---

## 5. Amazon RDS & DynamoDB
- **Console Path**: RDS -> Databases (`teampulse-rds-db`) & DynamoDB -> Tables (`teampulse-analytics-events`)
- **Configuration**: RDS PostgreSQL in private data subnets for transactional data; DynamoDB for high-throughput event analytics.
- <img width="940" height="422" alt="image" src="https://github.com/user-attachments/assets/989ce819-d7fb-433c-82e7-853457f8a88d" />
- <img width="940" height="179" alt="image" src="https://github.com/user-attachments/assets/b4e8bd6d-044b-41c2-9163-d07ceedf18d9" />



---

## 6. AWS EventBridge & Lambda Automation
- **Console Path**: Lambda -> Functions (`teampulse-streak-calculator`) & EventBridge -> Rules (`teampulse-activity-trigger`)
- **Configuration**: Asynchronous event-driven workflow calculating streaks and updating badges.
- <img width="940" height="397" alt="image" src="https://github.com/user-attachments/assets/85d9fecb-8334-43e7-8f0f-f90ad1e23095" />
- <img width="940" height="351" alt="image" src="https://github.com/user-attachments/assets/8cce0936-d286-47a5-980c-886442785813" />



---

## 7. Amazon CloudWatch Centralized Logging
- **Console Path**: CloudWatch -> Logs -> Log groups
- **Configuration**: Centralized log collection streams from ECS workloads (`/ecs/teampulse-identity-task`) and Lambda functions (`/aws/lambda/teampulse-streak-calculator`).
- <img width="1096" height="484" alt="image" src="https://github.com/user-attachments/assets/9d245ffe-f5c3-47aa-b58d-8c9bee51c8bb" />
- <img width="1911" height="667" alt="image" src="https://github.com/user-attachments/assets/62d9e08d-08a7-4fb0-850b-08c925493112" />


