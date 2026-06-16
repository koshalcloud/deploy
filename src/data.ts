/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SkillDetail, ArchitectureNode, ProjectShowcase } from './types';

export const skillsData: SkillDetail[] = [
  {
    id: 'terraform',
    name: 'Terraform (IaC)',
    category: 'iac',
    proficiency: 96,
    yearsOfExperience: 6,
    highlightText: 'Created enterprise module registries used across 3 major tech divisions. Provisioned 500+ secure hybrid-VPC subnet nodes with zero-downtime blueprints.',
    codeSnippetTitle: 'Multi-Region High Availability GCP & AWS Terraform Module',
    codeSnippetLanguage: 'hcl',
    codeSnippet: `# IaC Configuration - Main VPC Interconnect with HA Routing
module "hybrid_network" {
  source  = "kaushalkarma/hybrid-vpc/gcp"
  version = "3.2.1"

  project_id   = "kaushal-multi-cloud-prod"
  network_name = "production-backbone"
  routing_mode = "GLOBAL"

  subnets = [
    {
      subnet_name      = "gke-primary-us"
      subnet_ip        = "10.140.0.0/20"
      subnet_region    = "us-central1"
      flow_logs_config = true
    },
    {
      subnet_name      = "gke-secondary-us"
      subnet_ip        = "10.142.0.0/20"
      subnet_region    = "us-east4"
      flow_logs_config = true
    }
  ]

  vpn_gateways = {
    aws_us_east_1 = "192.0.2.78"
    azure_west_us = "198.51.100.12"
  }
}

resource "google_compute_router_interface" "router_interconnect_1" {
  name    = "kaushal-interconnect-router-if-1"
  router  = google_compute_router.cloud_backbone_router.name
  region  = "us-central1"
  ip_range = "169.254.1.1/30"
}`
  },
  {
    id: 'kubernetes',
    name: 'Kubernetes & Helm',
    category: 'containers',
    proficiency: 98,
    yearsOfExperience: 6,
    highlightText: 'Designed and deployed distributed K8s clusters (EKS, GKE, AKS) with high availability multi-master topology. Implemented Istio service mesh and custom operators.',
    codeSnippetTitle: 'Kubernetes Autoscaling and Proactive Healing Deployment Manifest',
    codeSnippetLanguage: 'yaml',
    codeSnippet: `# Production Deployment with Resource Clamping & Proactive Healing
apiVersion: apps/v1
kind: Deployment
metadata:
  name: lead-microservice-web
  namespace: prod-core
  labels:
    app: secure-gateway
    architect: kaushal-karma
spec:
  replicas: 5
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 25%
      maxUnavailable: 0
  selector:
    matchLabels:
      app: secure-gateway
  template:
    metadata:
      labels:
        app: secure-gateway
    spec:
      containers:
      - name: gateway-engine
        image: gcr.io/kaushal-karma-portfolio/gateway:v2.4.9
        ports:
        - containerPort: 8080
        resources:
          limits:
            cpu: "2"
            memory: "4Gi"
          requests:
            cpu: "500m"
            memory: "1Gi"
        livenessProbe:
          httpGet:
            path: /healthz/live
            port: 8080
          initialDelaySeconds: 15
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /healthz/ready
            port: 8080
          initialDelaySeconds: 5
          periodSeconds: 5`
  },
  {
    id: 'docker',
    name: 'Docker & Container Security',
    category: 'containers',
    proficiency: 95,
    yearsOfExperience: 7,
    highlightText: 'Authored secure container base images reducing exploit volume by 94%. Implemented strict non-root policies, multi-stage builders, and Trivy CVE scanning gates.',
    codeSnippetTitle: 'Multi-Stage Hardened Distroless Production Dockerfile',
    codeSnippetLanguage: 'dockerfile',
    codeSnippet: `# Stage 1: Build & Security Audit
FROM golang:1.22-alpine AS builder
WORKDIR /src
RUN apk add --no-cache git ca-certificates && update-ca-certificates
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 GOOS=linux go build -ldflags="-w -s" -o /app/microservice .

# Stage 2: Distroless Non-Root Shell-Less Production Container
FROM gcr.io/distroless/static-debian12:latest-amd64
COPY --from=builder /etc/ssl/certs/ca-certificates.crt /etc/ssl/certs/
COPY --from=builder /app/microservice /app/microservice
USER 65534:65534
EXPOSE 8080
ENTRYPOINT ["/app/microservice"]`
  },
  {
    id: 'github-actions',
    name: 'CI/CD Pipelines',
    category: 'cicd',
    proficiency: 94,
    yearsOfExperience: 5,
    highlightText: 'Standardized automated build workflows across 40+ engineering groups. Integrated SonarQube quality gates, static security scans (SAST/DAST) & GitOps deployment pipelines.',
    codeSnippetTitle: 'Secure DevSecOps Pipeline (Lint -> Scan -> Multi-Cloud Build)',
    codeSnippetLanguage: 'yaml',
    codeSnippet: `# GitHub Actions DevSecOps workflow - Main Deployment
name: "SecOps Enterprise Pipeline"

on:
  push:
    branches: [ "main" ]

jobs:
  security-audit:
    runs-on: ubuntu-latest
    steps:
    - name: Checkout Code
      uses: actions/checkout@v4
      
    - name: Run Trufflehog Secret Scan
      uses: trufflesecurity/trufflehog@main
      with:
        path: ./
        base: \${{ github.event.before }}
        head: \${{ github.sha }}

    - name: Perform Container Security Audit
      uses: aquasecurity/trivy-action@master
      with:
        scan-type: 'fs'
        ignore-unfixed: true
        format: 'table'
        severity: 'HIGH,CRITICAL'
        exit-code: '1'`
  },
  {
    id: 'aws-cloud',
    name: 'Amazon Web Services (AWS)',
    category: 'cloud',
    proficiency: 93,
    yearsOfExperience: 6,
    highlightText: 'Implemented multi-account governance using AWS Organizations and Control Tower. Designed scalable EKS, RDS Core configurations, and serverless architectures.',
    codeSnippetTitle: 'AWS IAM Policy (Strict Zero Trust Cluster Least-Privilege)',
    codeSnippetLanguage: 'json',
    codeSnippet: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "KubernetesClusterProvisioningAuth",
      "Effect": "Allow",
      "Action": [
        "eks:DescribeCluster",
        "eks:ListClusters",
        "eks:UpdateClusterConfig",
        "ec2:DescribeSubnets",
        "ec2:DescribeVpcs",
        "iam:PassRole"
      ],
      "Resource": "arn:aws:eks:us-east-1:112233445566:cluster/kaushal-production-cluster"
    }
  ]
}`
  },
  {
    id: 'gcp-cloud',
    name: 'Google Cloud Platform (GCP)',
    category: 'cloud',
    proficiency: 95,
    yearsOfExperience: 5,
    highlightText: 'Configured global load-balancing with Cloud Armor WAF rules, managed large Anthos and GKE clusters, integrated billing optimizations with GKE Autopilot and spotting nodes.',
    codeSnippetTitle: 'Dynamic Google Cloud Armor WAF Rule Blueprint',
    codeSnippetLanguage: 'hcl',
    codeSnippet: `# Cloud Armor Configuration for API Protection
resource "google_compute_security_policy" "kaushal_cloud_armor" {
  name        = "production-api-waf-policy"
  description = "Thwarting Layer 7 DDoS and SQL Injection exploits"

  rule {
    action   = "deny(403)"
    priority = "1000"
    match {
      expr {
        expression = "evaluatePreconfiguredExpr('sqli-v33-stable')"
      }
    }
    description = "Thwart OWASP top 10 SQL Injection attempts"
  }

  rule {
    action   = "deny(414)"
    priority = "2000"
    match {
      versioned_expr = "SRC_IPS_V1"
      config {
        src_ip_ranges = ["192.0.2.0/24", "198.51.100.0/22"]
      }
    }
    description = "Blacklist hazardous malicious network CIDRs"
  }
}`
  },
  {
    id: 'monitoring-stack',
    name: 'Prometheus & Grafana',
    category: 'monitoring',
    proficiency: 91,
    yearsOfExperience: 5,
    highlightText: 'Engineered unified alerting systems utilizing custom metrics exporters. Cut false alarm spikes by 70% and reduced Mean Time to Resolution (MTTR) from 3 hours to 11 minutes.',
    codeSnippetTitle: 'Prometheus Alertmanager Rule Blueprint for Pod Starvation',
    codeSnippetLanguage: 'yaml',
    codeSnippet: `# Prometheus Rule Group configuring Alert Trigger threshold
groups:
- name: cluster-node-performance-alerts
  rules:
  - alert: CoreContainerCpuThrottlingHigh
    expr: sum(rate(container_cpu_cfs_throttled_seconds_total[5m])) by (container, pod, namespace) > 1.2
    for: 10m
    labels:
      severity: warning
      oncall_team: sre-kaushal-alerts
    annotations:
      summary: "High CPU Throttling detected on container {{ $labels.container }}"
      description: "Container is being actively restricted by hypervisor quotas. Request allocations should be scaled."`
  }
];

export const initialArchitectureNodes: ArchitectureNode[] = [
  {
    id: 'dns-cloudflare',
    name: 'Cloudflare GeoDNS Proxy',
    type: 'dns',
    platform: 'hybrid',
    health: 'healthy',
    metrics: { cpu: 8, memory: 12, network: '4.8 GB/s' },
    details: 'Global load balancer using active geographical latency metrics. Thwarts L3/L4 DDOS attacks and proxies requests back to continental edge points.',
    terraformHcl: `resource "cloudflare_record" "multi_cloud_gateway" {
  zone_id = "kaushal_karma_zone_hash"
  name    = "api"
  value   = "lb-global-anycast.kaushal.cloud"
  type    = "CNAME"
  proxied = true
}`
  },
  {
    id: 'aws-ingress',
    name: 'AWS Application Load Balancer',
    type: 'ingress',
    platform: 'aws',
    health: 'healthy',
    metrics: { cpu: 22, memory: 35, network: '2.1 GB/s' },
    details: 'Decentralized Application Load Balancer inside AWS VPC. Seamlessly handles SSL termination and decrypts traffic for US-East resources.',
    terraformHcl: `resource "aws_lb" "alb_us_east_1" {
  name               = "kaushal-alb-us-east"
  internal           = false
  load_balancer_type = "application"
  security_groups    = [aws_security_group.lb_sec_group.id]
  subnets            = module.aws_vpc.public_subnets
}`
  },
  {
    id: 'aws-compute',
    name: 'AWS EKS Cluster (US-East)',
    type: 'compute',
    platform: 'aws',
    health: 'healthy',
    metrics: { cpu: 45, memory: 61, network: '1.4 GB/s' },
    details: 'Fully managed Kubernetes cluster. Houses frontend microservices and message queues (Kafka) using autoscaled Bottlerocket node groups.',
    terraformHcl: `module "eks" {
  source  = "terraform-aws-modules/eks/aws"
  version = "19.15.0"
  cluster_name    = "eks-production-east"
  cluster_version = "1.28"
  vpc_id          = module.aws_vpc.vpc_id
  subnet_ids      = module.aws_vpc.private_subnets
}`
  },
  {
    id: 'gcp-ingress',
    name: 'GCP HTTP(S) Load Balancer',
    type: 'ingress',
    platform: 'gcp',
    health: 'healthy',
    metrics: { cpu: 18, memory: 28, network: '2.5 GB/s' },
    details: 'Global forwarding rule proxy. Distributes incoming customer requests pointing to GCP microservices directly into the GKE Node Pools in west-europe.',
    terraformHcl: `resource "google_compute_global_forwarding_rule" "gcp_forwarder" {
  name       = "gcp-global-anycast-forwarder"
  target     = google_compute_target_http_proxy.target_proxy.id
  port_range = "443"
}`
  },
  {
    id: 'gcp-compute',
    name: 'GCP GKE Cluster (Europe-West)',
    type: 'compute',
    platform: 'gcp',
    health: 'healthy',
    metrics: { cpu: 34, memory: 48, network: '1.2 GB/s' },
    details: 'Highly dynamic Google Kubernetes Engine cluster. Uses Autopilot nodes to leverage pricing efficiencies and dynamically host regional microservices.',
    terraformHcl: `resource "google_container_cluster" "gke_west_europe" {
  name     = "gke-production-west-europe"
  location = "europe-west1-b"
  enable_autopilot = true
  ip_allocation_policy {}
}`
  },
  {
    id: 'multi-cloud-db',
    name: 'CockroachDB Multi-Cloud cluster',
    type: 'database',
    platform: 'hybrid',
    health: 'healthy',
    metrics: { cpu: 12, memory: 41, network: '680 MB/s' },
    details: 'Multi-region horizontally scaling SQL engine bridging AWS RDS and GCP Cloud Spanner boundaries. Provides active-active transaction integrity with local schema pins.',
    terraformHcl: `# Horizontal Cross-Cloud Resilient Relational Database
resource "cockroach_cluster" "ha_db" {
  name           = "kaushal-corp-db"
  cloud_provider = "AWS" # Integrated cross-tunneling with GCP
  regions {
    name       = "us-east-1"
    node_count = 3
  }
}`
  }
];

export const portfolioProjects: ProjectShowcase[] = [
  {
    id: 'proj1',
    title: 'Zero-Downtime EKS-to-GKE Migrator Engine',
    role: 'Lead Cloud Architect & DevOps Consultant',
    clientArea: 'Fortune 500 Fintech Partner',
    description: 'Designed a completely automated live data and container ingestion engine that migrated 140+ microservices spanning transaction processing layers from AWS to GCP GKE with absolutely zero client session dropping.',
    impactMetrics: [
      '38% drop in VM/RAM infrastructure billing',
      'Zero application transaction loss during failover',
      'Unified Terraform deployment scripts across cloud borders'
    ],
    techStack: ['Kubernetes', 'Terraform', 'Istio Mesh', 'GCP GKE', 'AWS VPC Peering', 'Velero Migration'],
    architectureSummary: 'Built dynamic secure IPSec tunnels between clouds, configured Anycast load balancer routing profiles with weighted DNS split matching, and synced live database write offsets before initiating a seamless final cutover.'
  },
  {
    id: 'proj2',
    title: 'FinOps Orchestration & Billing Reductions',
    role: 'Developer & Cloud Cost Optimizer',
    clientArea: 'Omnichannel Logistics Provider',
    description: 'Conducted a deep systemic cloud audit of duplicate block storages, abandoned test nodes, and idle Kubernetes services. Installed Spot Instance group handlers, multi-region consolidation, and CPU core limits.',
    impactMetrics: [
      '$1.4M annual cloud spending saved',
      '99.99% operational SLA retained',
      'Eliminated 12 TB of unused legacy EBS/Storage logs'
    ],
    techStack: ['Prometheus', 'Grafana', 'EKS Cluster Optimizer', 'AWS CloudWatch Exporter', 'Trivy Cleaner'],
    architectureSummary: 'Provisioned custom serverless cleanup Lambdas that continuously prune detached resources and spin down DEV/STAGING container pods during non-working timezone hours.'
  },
  {
    id: 'proj3',
    title: 'SecOps Standardized DevSecOps standard Core',
    role: 'Principal Platform Engineer',
    clientArea: 'Multinational Healthcare Network',
    description: 'Eradicated shadow DevOps practices by constructing reusable centralized GitHub Enterprise Actions templates. Locked down clusters to prevent direct engineer access, routing all deployments via ArgoCD.',
    impactMetrics: [
      'Mean deployment speed improved by 210%',
      '100% compliance with HIPAA/PCI-DSS standards',
      'CVE container patch duration reduced from 9 days to 4 hours'
    ],
    techStack: ['ArgoCD', 'GitHub Actions', 'Docker Hardening', 'SonarQube', 'Vault Credentials Manager'],
    architectureSummary: 'Created secure ephemeral runner pools inside private subnets, established automated HashiCorp Vault key rotation, and barred unauthenticated container registry pulls.'
  }
];
