# E-Commerce Order Platform

Full-stack e-commerce inventory & order management platform built as a personal portfolio project by **Ganesh Babu Devalla** (Dec 2026).

## Features
- Product catalog with search, categories, stock & low-stock alerts
- Cart totals with stock validation, order creation (stock decrements)
- Admin dashboard: products, orders, revenue, low/out-of-stock stats
- JWT auth + RBAC demo (ADMIN / MANAGER / CUSTOMER)
- REST APIs: `GET /api/products?q=`, `GET|POST /api/orders`, `POST /api/auth/login`, `GET /api/health`
- PostgreSQL + Prisma schema (User, Product, Order, OrderItem) with seed script; demo data works without a DB

## Stack
Next.js 14 · React · TypeScript · Node.js · PostgreSQL · Prisma · Docker · Kubernetes · GitHub Actions

## Run locally
```bash
npm install
npm test
npm run dev   # http://localhost:3000
```

## Docker
```bash
docker compose up --build   # app :3000 + Postgres :5432
```

## Kubernetes
```bash
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/secret.example.yaml   # edit secrets first
kubectl apply -f k8s/deployment.yaml -f k8s/service.yaml -f k8s/ingress.yaml
```

## CI/CD
GitHub Actions (`.github/workflows/ci-cd.yml`): test → build → Docker image pushed to GHCR on `main`.

## Demo accounts
| Role | Email | Password |
|---|---|---|
| ADMIN | admin@demo.shop | admin123 |
| MANAGER | manager@demo.shop | manager123 |
| CUSTOMER | customer@demo.shop | customer123 |
