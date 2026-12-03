
output "frontend_bucket_name" {
  description = "S3 bucket hosting the frontend"
  value       = aws_s3_bucket.frontend.bucket
}

output "cloudfront_domain_name" {
  description = "CloudFront distribution domain"
  value       = aws_cloudfront_distribution.frontend.domain_name
}

output "frontend_url" {
  description = "Public frontend URL"
  value       = "https://${aws_cloudfront_distribution.frontend.domain_name}"
}

output "backend_environment_name" {
  description = "Elastic Beanstalk environment name"
  value       = aws_elastic_beanstalk_environment.feedback.name
}

output "backend_url" {
  description = "Backend Elastic Beanstalk URL"
  value       = "http://${aws_elastic_beanstalk_environment.feedback.cname}"
}
