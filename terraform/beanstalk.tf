
resource "aws_elastic_beanstalk_application" "feedback" {
  name = var.project_name
}

resource "aws_elastic_beanstalk_environment" "feedback" {
  name                = var.backend_environment_name
  application         = aws_elastic_beanstalk_application.feedback.name
  solution_stack_name = "64bit Amazon Linux 2023 v6.12.4 running Node.js 26"

  lifecycle {
    ignore_changes = [wait_for_ready_timeout]
  }
}
