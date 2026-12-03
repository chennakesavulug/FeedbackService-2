
variable "aws_region" {
  description = "AWS region for the Feedback Intake Service"
  type        = string
  default     = "ap-southeast-2"
}

variable "project_name" {
  description = "Project name"
  type        = string
  default     = "feedback-intake-service"
}

variable "environment" {
  description = "Deployment environment"
  type        = string
  default     = "production"
}

variable "frontend_bucket_name" {
  description = "S3 bucket hosting the React frontend"
  type        = string
  default     = "feedback-intake-frontend-2026"
}

variable "backend_environment_name" {
  description = "Elastic Beanstalk environment name"
  type        = string
  default     = "Feedback-intake-service-env"
}
