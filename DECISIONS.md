
# Feedback Intake Service – Architecture Decisions

## ADR-001: Frontend Framework

Decision:
Use React with Vite and TypeScript.

Reason:
- Component-based architecture.
- Fast development and build process.
- Type safety with TypeScript.
- Good ecosystem support.

Status: Accepted

## ADR-002: Backend Framework

Decision:
Use NestJS with Node.js.

Reason:
- Modular architecture.
- Dependency injection.
- Built-in support for validation and testing.
- Suitable for scalable REST APIs.

Status: Accepted

## ADR-003: Frontend Hosting

Decision:
Use Amazon S3 with CloudFront.

Reason:
- S3 provides static website asset storage.
- CloudFront provides CDN distribution.
- Better content delivery through edge locations.
- Cost-effective static application hosting.

Status: Accepted

## ADR-004: Backend Hosting

Decision:
Use AWS Elastic Beanstalk.

Reason:
- Simplifies Node.js application deployment.
- Manages application environment and infrastructure.
- Supports application versioning and deployments.
- Provides integration with AWS services.

Status: Accepted

## ADR-005: Infrastructure as Code

Decision:
Use Terraform.

Reason:
- Infrastructure can be version controlled.
- Repeatable infrastructure deployments.
- Infrastructure changes can be reviewed using terraform plan.
- Supports importing existing AWS resources.

Status: Accepted

## ADR-006: Data Storage

Decision:
Initially use in-memory storage.

Reason:
- Simplifies initial development.
- Avoids database infrastructure during the prototype stage.

Trade-off:
- Data is lost when the application restarts.
- Not suitable for production persistence.

Future Decision:
Evaluate Amazon RDS or DynamoDB.

Status: Temporary

## ADR-007: CDN and API Separation

Decision:
Use CloudFront for frontend delivery and Elastic Beanstalk for backend API hosting.

Reason:
- Separates frontend and backend deployment.
- Allows independent scaling and deployments.
- Keeps static frontend delivery separate from API processing.

Status: Accepted

## ADR-008: AWS Region

Decision:
Use ap-southeast-2.

Reason:
- Selected AWS deployment region for this project.

Status: Accepted


