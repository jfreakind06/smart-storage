# ElastiCache subnet group
resource "aws_elasticache_subnet_group" "main" {
  name       = "${var.project_name}-cache-subnet-${var.environment}"
  subnet_ids = aws_subnet.public[*].id
}

# ElastiCache Redis cluster (FREE TIER)
resource "aws_elasticache_cluster" "redis" {
  cluster_id           = "${var.project_name}-redis-${var.environment}"
  engine              = "redis"
  node_type           = "cache.t3.micro"
  num_cache_nodes     = 1
  parameter_group_name = "default.redis7"
  port                = 6379
  
  subnet_group_name  = aws_elasticache_subnet_group.main.name
  security_group_ids = [aws_security_group.redis.id]
  
  snapshot_retention_limit = 0
  maintenance_window      = "sun:05:00-sun:06:00"

  tags = {
    Name = "${var.project_name}-redis-${var.environment}"
  }
}
