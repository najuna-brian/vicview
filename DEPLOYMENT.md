# Deployment Guide for Vic View School Website

## Quick Deployment Options

### Option 1: Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Follow the prompts to link your project
```

### Option 2: Netlify

```bash
# Build the project
npm run build

# Deploy the out/ folder to Netlify
```

### Option 3: Manual Server Deployment

```bash
# Build the project
npm run build

# Copy the .next folder and other necessary files to your server
# Run with PM2 or similar process manager
npm install -g pm2
pm2 start npm --name "vicview" -- start
```

## Environment Configuration

### Email Setup (Optional)

1. Copy `.env.example` to `.env.local`
2. Configure SMTP settings:
   - For Gmail: Enable 2FA and create an App Password
   - For other providers: Use appropriate SMTP settings
3. Set recipient email addresses

### CMS Authentication (Production)

1. Set up GitHub OAuth App:

   - Go to GitHub Settings > Developer settings > OAuth Apps
   - Create new OAuth App
   - Set homepage URL to your domain
   - Set callback URL to `https://yourdomain.com/admin/`

2. Update `static/admin/config.yml`:
   ```yaml
   backend:
     name: github
     repo: your-username/your-repo
     branch: main
     auth_endpoint: api/auth
   ```

## Domain Setup

1. Update `NEXT_PUBLIC_SITE_URL` in environment variables
2. Configure DNS settings
3. Set up SSL certificate

## Performance Optimization

- Images are automatically optimized by Next.js
- Consider using a CDN for static assets
- Enable gzip compression on your server

## Monitoring

- Set up error tracking (Sentry recommended)
- Configure analytics (Google Analytics)
- Monitor uptime and performance

## Backup Strategy

- Content is stored in Git (automatic backup)
- Set up database backups if using dynamic content
- Backup uploaded images regularly
