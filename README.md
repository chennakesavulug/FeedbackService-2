**************************************************************************************************************************
Setup Guide

Create a folder C:\feedback-intake-service

copy frontend folder,
copy backend folder,
copy terraform folder,
env.development,
env.production

Run backend in one terminal C:\Practice\feedback-intake-service\backend

npm install,
npm run build,
npm run start:dev

Run frontend in second terminal C:\Practice\feedback-intake-service\frontend 
npm install,
npm run build,
npm run dev

local URL for UI:http://localhost:5173/,
local URL for Backend:http://localhost:3000/

**************************************************************************************************************************
Feedback Intake Service – AWS Deployment

1. Project Overview
The Feedback Intake Service is a full-stack application deployed on AWS.
It consists of:
•	Frontend: React with Vite
•	Backend: NestJS / Node.js
•	Frontend Hosting: Amazon S3
•	CDN: Amazon CloudFront
•	Backend Hosting: AWS Elastic Beanstalk
•	Infrastructure as Code: Terraform
•	Data Storage: In-memory storage

2. AWS Architecture
                 Users
                   |
                   v
             CloudFront CDN
                   |
                   v
              Amazon S3
             React Frontend
                   |
                   | API Requests
                   v
         Elastic Beanstalk
              NestJS API
                   |
                   v
             In-memory Data

3. AWS Resources
Resource	Configuration
AWS Region	ap-southeast-2
S3 Bucket	feedback-intake-frontend-2026
CloudFront Distribution	EKYVU75RWL5SB
CloudFront Domain	d32cyucty4smu7.cloudfront.net
Elastic Beanstalk Application	feedback-intake-service
Elastic Beanstalk Environment	Feedback-intake-service-env
Environment ID	e-3xphsw76yf
Runtime	Node.js 26
Platform	Amazon Linux 2023

4. Project Structure
terraform/
├── provider.tf
├── variables.tf
├── outputs.tf
├── s3.tf
├── cloudfront.tf
├── beanstalk.tf
├── .gitignore
└── README.md

5. Prerequisites
Install:
•	AWS CLI
•	Terraform
•	AWS account
•	IAM permissions for the required AWS resources
Configure AWS credentials:
aws configure
Verify AWS authentication:
aws sts get-caller-identity

6. Terraform Commands
Navigate to the Terraform directory:
cd terraform
Initialize Terraform:
terraform init
Format configuration:
terraform fmt
Validate configuration:
terraform validate
Review infrastructure changes:
terraform plan
Apply approved changes:
terraform apply
View Terraform outputs:
terraform output


7. Existing Infrastructure Import
The existing AWS resources were imported into Terraform rather than recreated.
terraform import aws_s3_bucket.frontend feedback-intake-frontend-2026

terraform import aws_cloudfront_distribution.frontend EKYVU75RWL5SB

terraform import aws_elastic_beanstalk_application.feedback feedback-intake-service

terraform import aws_elastic_beanstalk_environment.feedback e-3xphsw76yf
Note: These import commands are for initial setup only. They should not be repeated after successful import.

8. Deployment URLs
Frontend
https://d32cyucty4smu7.cloudfront.net
Backend
http://Feedback-intake-service-env.eba-qnzp2e2w.ap-southeast-2.elasticbeanstalk.com


9. Terraform Outputs
terraform output frontend_url

terraform output backend_url

terraform output frontend_bucket_name

terraform output backend_environment_name

10. Terraform State Management
Terraform state tracks the AWS resources managed by this configuration.
Important:
•	Never commit Terraform state files to Git.
•	Keep state backups securely.
•	Use remote state storage with locking for team or production workflows.
•	Do not manually edit the state file.

11. Important Notes
•	Frontend files are hosted in S3 and delivered through CloudFront.
•	Backend API is hosted in Elastic Beanstalk.
•	Backend currently uses in-memory storage.
•	In-memory data is not persistent across application restarts or instance replacements.
•	Frontend API configuration must point to the deployed backend URL.
•	The backend currently uses HTTP at its Elastic Beanstalk endpoint; configure HTTPS before production use.

12. Future Improvements
•	Configure a custom domain and HTTPS for the backend.
•	Add an API Gateway or load-balancer-based API architecture if required.
•	Add persistent database storage.
•	Configure CloudWatch monitoring and logging.
•	Configure CI/CD using GitHub Actions.
•	Store Terraform state in an encrypted S3 backend with locking.
•	Add environment-specific Terraform configurations.
________________________________________
Project: Feedback Intake Service
Infrastructure: AWS
Infrastructure as Code: Terraform
Backend: NestJS
Frontend: React + Vite




