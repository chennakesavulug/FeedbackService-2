
resource "aws_s3_bucket" "frontend" {
  bucket = var.frontend_bucket_name

  tags = {
    Project     = "Feedback Intake Service"
    Environment = "Production"
  }
}
