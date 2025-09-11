#!/bin/bash

# Smart Storage UAE - Deploy All Services to ECS

# Get infrastructure details
CLUSTER_NAME="smartstorage-cluster-dev"
SUBNETS=($(aws ec2 describe-subnets --filters "Name=vpc-id,Values=vpc-08beca32c2f3dcccd" "Name=tag:Name,Values=*private*" --query 'Subnets[*].SubnetId' --output text))
SECURITY_GROUP=$(aws ec2 describe-security-groups --filters "Name=vpc-id,Values=vpc-08beca32c2f3dcccd" "Name=group-name,Values=*ecs*" --query 'SecurityGroups[0].GroupId' --output text)

echo "🚀 Deploying Smart Storage UAE Services to ECS..."
echo "Cluster: $CLUSTER_NAME"
echo "Subnets: ${SUBNETS[*]}"
echo "Security Group: $SECURITY_GROUP"

# Deploy API Service
echo "📡 Deploying Smart Storage API..."
aws ecs create-service \
  --cluster $CLUSTER_NAME \
  --service-name smart-storage-api-service \
  --task-definition smart-storage-api:1 \
  --desired-count 1 \
  --launch-type FARGATE \
  --network-configuration "awsvpcConfiguration={subnets=[${SUBNETS[0]},${SUBNETS[1]}],securityGroups=[$SECURITY_GROUP],assignPublicIp=DISABLED}" \
  --load-balancers targetGroupArn=arn:aws:elasticloadbalancing:us-east-1:351862866187:targetgroup/smartstorage-api-tg/eca05e107a536ed2,containerName=smart-storage-api,containerPort=3000 \
  --health-check-grace-period-seconds 120

# Deploy Web Service
echo "💻 Deploying Smart Storage Web App..."
aws ecs create-service \
  --cluster $CLUSTER_NAME \
  --service-name smart-storage-web-service \
  --task-definition smart-storage-web:1 \
  --desired-count 1 \
  --launch-type FARGATE \
  --network-configuration "awsvpcConfiguration={subnets=[${SUBNETS[0]},${SUBNETS[1]}],securityGroups=[$SECURITY_GROUP],assignPublicIp=DISABLED}" \
  --load-balancers targetGroupArn=arn:aws:elasticloadbalancing:us-east-1:351862866187:targetgroup/smartstorage-web-tg/ffde2ab9ad10b312,containerName=smart-storage-web,containerPort=3001 \
  --health-check-grace-period-seconds 120

# Deploy Admin Service
echo "⚙️ Deploying Smart Storage Admin Dashboard..."
aws ecs create-service \
  --cluster $CLUSTER_NAME \
  --service-name smart-storage-admin-service \
  --task-definition smart-storage-admin:1 \
  --desired-count 1 \
  --launch-type FARGATE \
  --network-configuration "awsvpcConfiguration={subnets=[${SUBNETS[0]},${SUBNETS[1]}],securityGroups=[$SECURITY_GROUP],assignPublicIp=DISABLED}" \
  --load-balancers targetGroupArn=arn:aws:elasticloadbalancing:us-east-1:351862866187:targetgroup/smartstorage-admin-tg/be06125147e38f11,containerName=smart-storage-admin,containerPort=3002 \
  --health-check-grace-period-seconds 120

# Deploy Driver Service
echo "🚛 Deploying Smart Storage Driver App..."
aws ecs create-service \
  --cluster $CLUSTER_NAME \
  --service-name smart-storage-driver-service \
  --task-definition smart-storage-driver:1 \
  --desired-count 1 \
  --launch-type FARGATE \
  --network-configuration "awsvpcConfiguration={subnets=[${SUBNETS[0]},${SUBNETS[1]}],securityGroups=[$SECURITY_GROUP],assignPublicIp=DISABLED}" \
  --load-balancers targetGroupArn=arn:aws:elasticloadbalancing:us-east-1:351862866187:targetgroup/smartstorage-driver-tg/3bf1bf6535a8a8bd,containerName=smart-storage-driver,containerPort=3003 \
  --health-check-grace-period-seconds 120

echo "✅ All Smart Storage services deployed!"
echo "🌐 Load Balancer: http://smartstorage-alb-dev-1068122753.us-east-1.elb.amazonaws.com"
echo "📊 Check service status: aws ecs describe-services --cluster $CLUSTER_NAME --services smart-storage-api-service smart-storage-web-service smart-storage-admin-service smart-storage-driver-service"