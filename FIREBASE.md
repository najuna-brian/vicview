# Firebase Deployment Guide for Vic View School

## Prerequisites

1. Install Firebase CLI: `npm install -g firebase-tools`
2. Create a Firebase project at https://console.firebase.google.com

## Setup Steps

### 1. Initialize Firebase

```bash
firebase login
firebase init hosting
```

### 2. Configure Firebase

- Select your Firebase project
- Set public directory to `out`
- Configure as single-page app: Yes
- Overwrite index.html: No

### 3. Build and Deploy

```bash
# Build the static site
npm run build

# Deploy to Firebase
firebase deploy
```

## Build Configuration

The project is configured for static export with:

- `output: 'export'` in next.config.ts
- Image optimization disabled for static hosting
- Trailing slashes enabled for better Firebase compatibility

## Environment Variables

For production deployment:

1. Set up Firebase environment config:
   ```bash
   firebase functions:config:set smtp.host="smtp.gmail.com"
   firebase functions:config:set smtp.user="your-email@gmail.com"
   ```

## Custom Domain

1. Go to Firebase Console > Hosting
2. Add custom domain
3. Verify domain ownership
4. Update DNS records as instructed

## Continuous Deployment

Set up GitHub Actions for automatic deployment:

1. Add Firebase service account key to GitHub secrets
2. Use the provided workflow file

## Important Notes

- Static export means API routes won't work on Firebase Hosting
- For dynamic features, consider Firebase Functions
- Email functionality will need to be moved to Firebase Functions
