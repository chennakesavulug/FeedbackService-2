
# Feedback Intake Service – Application Hardening

## 1. Application Security

- [ ] Enable HTTPS for backend API.
- [ ] Configure TLS certificate.
- [ ] Restrict CORS to trusted frontend domains.
- [ ] Implement API rate limiting.
- [ ] Add request validation using DTOs.
- [ ] Configure secure HTTP headers.
- [ ] Prevent SQL injection when database is introduced.
- [ ] Validate and sanitize user inputs.
- [ ] Avoid exposing sensitive error details.

## 2. AWS Security

### S3
- [ ] Enable S3 Block Public Access.
- [ ] Use CloudFront Origin Access Control (OAC).
- [ ] Enable bucket versioning.
- [ ] Apply least-privilege IAM policies.

### CloudFront
- [ ] Enforce HTTPS using viewer protocol policy.
- [ ] Configure appropriate cache policies.
- [ ] Configure custom error responses if required.
- [ ] Review access restrictions.

### Elastic Beanstalk
- [ ] Use least-privilege IAM roles.
- [ ] Configure environment variables securely.
- [ ] Avoid storing secrets in source code.
- [ ] Review security groups.
- [ ] Configure HTTPS through a load balancer or supported TLS termination architecture.

## 3. Application Reliability

- [ ] Add centralized exception handling.
- [ ] Add request timeout handling.
- [ ] Configure health-check endpoint.
- [ ] Configure CloudWatch logging.
- [ ] Configure CloudWatch alarms.
- [ ] Implement graceful application shutdown.
- [ ] Add persistent database storage.
- [ ] Configure backup and recovery.

## 4. API Protection

- [ ] Validate request payloads.
- [ ] Implement pagination.
- [ ] Add rate limiting.
- [ ] Configure maximum request payload size.
- [ ] Configure appropriate HTTP status codes.
- [ ] Add API authentication if required.

## 5. Deployment Security

- [ ] Never commit AWS credentials.
- [ ] Never commit Terraform state files.
- [ ] Store secrets in AWS Secrets Manager.
- [ ] Use GitHub Actions secrets for CI/CD.
- [ ] Review Terraform plans before applying.
- [ ] Use separate IAM roles for deployment.

## 6. Monitoring and Logging

- [ ] Enable Elastic Beanstalk application logs.
- [ ] Monitor API response times.
- [ ] Monitor application errors.
- [ ] Configure CloudWatch alarms.
- [ ] Monitor AWS resource health.

## 7. Production Readiness Checklist

- [ ] HTTPS enabled
- [ ] Persistent database configured
- [ ] Authentication implemented if required
- [ ] API validation enabled
- [ ] Rate limiting enabled
- [ ] Logging configured
- [ ] Monitoring configured
- [ ] Backup strategy configured
- [ ] CI/CD configured
- [ ] Security review completed

## 8. Current Security Limitations

- Backend endpoint currently uses HTTP.
- Application uses in-memory storage.
- Authentication is not implemented.
- Production monitoring is not fully configured.


