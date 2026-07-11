# 9. Deployment Strategy

## 9.1 Environment Setup

### Environment Variables

```bash
# .env.example

# Application
NODE_ENV=development
PORT=5000
APP_NAME=SkillBridge

# Database
MONGODB_URI=mongodb://localhost:27017/skillbridge
MONGODB_URI_PROD=mongodb+srv://...
DB_POOL_SIZE=10

# Authentication
JWT_SECRET=your-super-secret-jwt-key-min-32-characters
JWT_EXPIRE=7d
REFRESH_TOKEN_SECRET=your-refresh-secret-key-min-32-characters
REFRESH_TOKEN_EXPIRE=30d
BCRYPT_ROUNDS=12

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
EMAIL_FROM=noreply@skillbridge.com

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
CLOUDINARY_FOLDER=skillbridge

# OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
FACEBOOK_APP_ID=your-facebook-app-id
FACEBOOK_APP_SECRET=your-facebook-app-secret

# Security
CORS_ORIGIN=http://localhost:3000
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX=100

# Redis (Optional)
REDIS_URL=redis://localhost:6379
REDIS_PASSWORD=your-redis-password

# Monitoring
SENTRY_DSN=your-sentry-dsn
LOG_LEVEL=info
```

## 9.2 Deployment Process

### GitHub Actions CI/CD Pipeline

```yaml
# .github/workflows/deploy.yml
name: Deploy SkillBridge

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: |
          cd backend && npm ci
          cd ../frontend && npm ci

      - name: Run tests
        run: |
          cd backend && npm test
          cd ../frontend && npm test

      - name: Run linting
        run: |
          cd backend && npm run lint
          cd ../frontend && npm run lint

  deploy-frontend:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v3
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'

  deploy-backend:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v3

      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{secrets.HEROKU_API_KEY}}
          heroku_app_name: "skillbridge-api"
          heroku_email: ${{secrets.HEROKU_EMAIL}}
```

## 9.3 Infrastructure

### AWS Architecture

```text
┌─────────────────────────────────────────────────────┐
│                    CloudFront                       │
│                   (CDN / SSL)                       │
└─────────────────────┬───────────────────────────────┘
                      │
┌─────────────────────▼───────────────────────────────┐
│                    S3 Bucket                        │
│              (Static File Hosting)                  │
└─────────────────────────────────────────────────────┘

┌─────────────────────┬───────────────────────────────┐
│      EC2 Instance    │      EC2 Instance            │
│    (Backend API)     │    (Backend API)             │
└─────────────────────┴───────────────────────────────┘
                      │
┌─────────────────────▼───────────────────────────────┐
│              Load Balancer (ELB)                    │
└─────────────────────────────────────────────────────┘

┌─────────────────────┬───────────────────────────────┐
│    MongoDB Atlas     │      Redis (ElastiCache)     │
│     (Database)       │      (Caching Layer)         │
└─────────────────────┴───────────────────────────────┘
```

### Alternative Deployment Options

| Service | Frontend | Backend | Database |
|---|---|---|---|
| Vercel + MongoDB | ✅ Vercel | ✅ Vercel Serverless | ✅ MongoDB Atlas |
| Netlify + Heroku | ✅ Netlify | ✅ Heroku | ✅ MongoDB Atlas |
| AWS Amplify | ✅ Amplify | ✅ Lambda | ✅ DynamoDB |
| DigitalOcean | ✅ App Platform | ✅ App Platform | ✅ Managed DB |

## 9.4 Monitoring & Logging

### Winston Logger Configuration

```javascript
import winston from 'winston';

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' }),
    new winston.transports.Console({
      format: winston.format.simple()
    })
  ]
});
```

### Monitoring Tools

| Tool | Purpose |
|---|---|
| Sentry | Error tracking |
| New Relic | Performance monitoring |
| LogRocket | Session replay |
| Datadog | Infrastructure monitoring |
| UptimeRobot | Uptime monitoring |

## 9.5 Backup Strategy

### Database Backup Script

```bash
#!/bin/bash
# backup.sh

DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backups/mongodb"
FILENAME="skillbridge_$DATE.gz"

# Create backup
mongodump --uri=$MONGODB_URI --archive=$BACKUP_DIR/$FILENAME --gzip

# Upload to S3
aws s3 cp $BACKUP_DIR/$FILENAME s3://skillbridge-backups/$FILENAME

# Keep only last 30 days
find $BACKUP_DIR -name "*.gz" -mtime +30 -delete
```

### Backup Schedule

- Automated daily backups at 2 AM
- Weekly full backups stored for 30 days
- Monthly backups stored for 12 months
- Off-site replication enabled

## 9.6 Disaster Recovery

### Recovery Plan

| Scenario | RTO | RPO | Recovery Action |
|---|---|---|---|
| Database failure | 1 hour | 24 hours | Restore from latest backup |
| Server failure | 30 mins | 15 mins | Auto-scaling replacement |
| Region failure | 4 hours | 1 hour | Failover to backup region |
| Data corruption | 2 hours | 24 hours | Point-in-time recovery |

### Rollback Plan

1. Identify the issue
2. Stop deployment
3. Revert to previous version
4. Verify functionality
5. Notify stakeholders