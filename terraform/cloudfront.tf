
resource "aws_cloudfront_distribution" "frontend" {
  enabled             = true
  default_root_object = "index.html"
  is_ipv6_enabled     = true
  http_version        = "http2"
  price_class         = "PriceClass_All"
  wait_for_deployment = true

  aliases = []

  tags = {
    Name = "feedback-intake-oac"
  }

  default_cache_behavior {
    allowed_methods        = ["GET", "HEAD"]
    cached_methods         = ["GET", "HEAD"]
    target_origin_id       = "feedback-intake-frontend-2026.s3.ap-southeast-2.amazonaws.com-mx61oyxszjx"
    viewer_protocol_policy = "redirect-to-https"
    compress               = true
    cache_policy_id        = "658327ea-f89d-4fab-a63d-7e88639e58f6"
  }

  origin {
    domain_name              = "feedback-intake-frontend-2026.s3.ap-southeast-2.amazonaws.com"
    origin_id                = "feedback-intake-frontend-2026.s3.ap-southeast-2.amazonaws.com-mx61oyxszjx"
    origin_access_control_id = "E1LBYF72P5HJL"
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
      locations        = []
    }
  }

  viewer_certificate {
    cloudfront_default_certificate = true
    minimum_protocol_version       = "TLSv1"
  }
}
