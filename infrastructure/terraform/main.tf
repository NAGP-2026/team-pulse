# TeamPulse Infrastructure - Terraform AWS Configuration
# Session 3: Cloud Deployment, Security, and Networking Architecture

terraform {
  required_version = ">= 1.5.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = "us-east-1"
}

# --- 1. NETWORKING: VPC & SUBNETS ---
resource "aws_vpc" "main" {
  cidr_block           = "10.0.0.0/16"
  enable_dns_hostnames = true
  enable_dns_support   = true

  tags = { Name = "teampulse-vpc" }
}

resource "aws_internet_gateway" "igw" {
  vpc_id = aws_vpc.main.id
  tags   = { Name = "teampulse-igw" }
}

resource "aws_subnet" "public_1" {
  vpc_id                  = aws_vpc.main.id
  cidr_block              = "10.0.1.0/24"
  availability_zone       = "us-east-1a"
  map_public_ip_on_launch = true
  tags                    = { Name = "teampulse-public-1" }
}

resource "aws_subnet" "private_app_1" {
  vpc_id            = aws_vpc.main.id
  cidr_block        = "10.0.10.0/24"
  availability_zone = "us-east-1a"
  tags              = { Name = "teampulse-private-app-1" }
}

resource "aws_subnet" "private_data_1" {
  vpc_id            = aws_vpc.main.id
  cidr_block        = "10.0.20.0/24"
  availability_zone = "us-east-1a"
  tags              = { Name = "teampulse-private-data-1" }
}

# --- 2. SECURITY GROUPS ---
resource "aws_security_group" "alb_sg" {
  name        = "teampulse-alb-sg"
  description = "Allow inbound HTTP/HTTPS traffic to ALB"
  vpc_id      = aws_vpc.main.id

  ingress {
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_security_group" "ecs_tasks_sg" {
  name        = "teampulse-ecs-tasks-sg"
  description = "Allow traffic from ALB to ECS tasks in private subnets"
  vpc_id      = aws_vpc.main.id

  ingress {
    from_port       = 0
    to_port         = 0
    protocol        = "-1"
    security_groups = [aws_security_group.alb_sg.id]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

# --- 3. STORAGE & DATABASES (RDS & DynamoDB) ---
resource "aws_db_subnet_group" "rds_subnet_group" {
  name       = "teampulse-rds-subnets"
  subnet_ids = [aws_subnet.private_data_1.id, aws_subnet.private_app_1.id]
}

resource "aws_db_instance" "rds_postgres" {
  identifier             = "teampulse-rds-db"
  engine                 = "postgres"
  engine_version         = "15.4"
  instance_class         = "db.t4g.micro"
  allocated_storage      = 20
  db_name                = "teampulsedb"
  username               = "dbadmin"
  password               = "SecureTeamPulsePassword2026!"
  db_subnet_group_name   = aws_db_subnet_group.rds_subnet_group.name
  skip_final_snapshot    = true
  publicly_accessible    = false
}

resource "aws_dynamodb_table" "analytics_table" {
  name         = "teampulse-analytics-events"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "userId"
  range_key    = "timestamp"

  attribute {
    name = "userId"
    type = "S"
  }

  attribute {
    name = "timestamp"
    type = "S"
  }

  tags = { Name = "teampulse-dynamodb-analytics" }
}

# --- 4. S3 FRONTEND HOSTING ---
resource "aws_s3_bucket" "frontend_bucket" {
  bucket        = "teampulse-wellness-frontend-bucket-2026"
  force_destroy = true
}

resource "aws_s3_bucket_website_configuration" "frontend_website" {
  bucket = aws_s3_bucket.frontend_bucket.id

  index_document {
    suffix = "index.html"
  }

  error_document {
    key = "index.html"
  }
}

# --- 5. ECS CLUSTER & MICROSERVICES ---
resource "aws_ecs_cluster" "ecs_cluster" {
  name = "teampulse-cluster"
}

# --- 6. EVENTBRIDGE & LAMBDA AUTOMATION ---
resource "aws_iam_role" "lambda_exec" {
  name = "teampulse_lambda_exec_role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Action = "sts:AssumeRole"
      Effect = "Allow"
      Principal = { Service = "lambda.amazonaws.com" }
    }]
  })
}

resource "aws_lambda_function" "streak_calculator" {
  filename         = "lambda_streak.zip"
  function_name    = "teampulse-streak-calculator"
  role             = aws_iam_role.lambda_exec.arn
  handler          = "index.handler"
  runtime          = "nodejs18.x"
  source_code_hash = filebase64sha256("main.tf") # placeholder hash
}
