
# Feedback Intake Service – Project Plan

## 1. Project Overview

Full-stack feedback application deployed on AWS.

- Frontend: React + Vite + TypeScript
- Backend: NestJS + Node.js
- Frontend Hosting: Amazon S3
- CDN: Amazon CloudFront
- Backend Hosting: AWS Elastic Beanstalk
- Infrastructure: Terraform
- Region: ap-southeast-2

## 2. Completed Tasks

- [x] Created React frontend
- [x] Created NestJS backend
- [x] Implemented feedback submission API
- [x] Implemented feedback listing API
- [x] Implemented feedback update API
- [x] Implemented frontend and backend integration
- [x] Configured AWS S3 bucket
- [x] Configured CloudFront distribution
- [x] Deployed backend to Elastic Beanstalk
- [x] Configured frontend API URL
- [x] Verified frontend and backend connectivity
- [x] Imported existing AWS resources into Terraform

## 3. In Progress

- [ ] Improve frontend UI and responsiveness
- [ ] Add backend API validation
- [ ] Improve error handling
- [ ] Increase unit test coverage
- [ ] Add API documentation using Swagger

## 4. Future Enhancements

### Database
- [ ] Integrate Amazon RDS or DynamoDB
- [ ] Implement persistent feedback storage
- [ ] Add database migrations if using a relational database

### Security
- [ ] Configure HTTPS for backend
- [ ] Configure secure environment variables
- [ ] Implement API rate limiting
- [ ] Configure CORS restrictions
- [ ] Add authentication and authorization if required

### DevOps
- [ ] Configure GitHub Actions CI/CD
- [ ] Automate frontend deployment
- [ ] Automate backend deployment
- [ ] Configure Terraform remote state

### Monitoring
- [ ] Configure CloudWatch logs
- [ ] Configure CloudWatch alarms
- [ ] Monitor API performance

## 5. Deployment URLs

Frontend:
https://d32cyucty4smu7.cloudfront.net

Backend:
http://feedback-intake-service-env.eba-qnzp2e2w.ap-southeast-2.elasticbeanstalk.com

## 6. Current Limitations

- Backend uses in-memory storage.
- Feedback data is not persistent.
- Backend currently uses HTTP.
- CI/CD pipeline is not configured.

