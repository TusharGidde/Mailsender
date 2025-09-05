# BulkMailer Deployment Guide

This guide will help you deploy your BulkMailer application with the frontend on Vercel and the backend on Render.

## Prerequisites

- GitHub account
- Vercel account (free tier available)
- Render account (free tier available)
- MongoDB Atlas account (free tier available)

## Part 1: Backend Deployment on Render

### Step 1: Prepare Your Repository

1. Push your code to GitHub
2. Make sure your `.env` file is NOT committed (it should be in `.gitignore`)

### Step 2: Set Up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free cluster
3. Create a database user
4. Whitelist all IP addresses (0.0.0.0/0) for Render deployment
5. Get your connection string

### Step 3: Deploy Backend on Render

1. Go to [Render](https://render.com)
2. Click "New" → "Web Service"
3. Connect your GitHub repository
4. Configure the service:
   - **Name**: `bulkmailer-backend`
   - **Environment**: `Node`
   - **Region**: Choose closest to your users
   - **Branch**: `main`
   - **Root Directory**: Leave empty (since server.js is in root)
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

### Step 4: Set Environment Variables on Render

In your Render service dashboard, go to "Environment" and add:

```
NODE_ENV=production
PORT=10000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random
CORS_ORIGIN=https://your-vercel-app-name.vercel.app
```

### Step 5: Update server.js for Production

Make sure your server.js has proper CORS configuration:

```javascript
// CORS configuration
const corsOptions = {
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true,
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
```

## Part 2: Frontend Deployment on Vercel

### Step 1: Update API Configuration

1. Update `client/.env.production` with your Render backend URL:
   ```
   REACT_APP_API_URL=https://your-render-service-name.onrender.com
   GENERATE_SOURCEMAP=false
   ```

### Step 2: Deploy to Vercel

#### Option A: Using Vercel CLI (Recommended)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy from your project root:
   ```bash
   vercel
   ```

4. Follow the prompts:
   - Set up and deploy? `Y`
   - Which scope? Choose your account
   - Link to existing project? `N`
   - Project name: `bulkmailer` (or your preferred name)
   - In which directory is your code located? `./client`

#### Option B: Using Vercel Dashboard

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Create React App
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`
   - **Install Command**: `npm install`

### Step 3: Set Environment Variables on Vercel

In your Vercel project dashboard, go to "Settings" → "Environment Variables" and add:

```
REACT_APP_API_URL=https://your-render-service-name.onrender.com
GENERATE_SOURCEMAP=false
```

## Part 3: Update Your Code for Production

### Update API Calls

Replace all `axios` imports in your React components with the configured API instance:

```javascript
// Instead of: import axios from 'axios';
import api from '../config/api';

// Then use 'api' instead of 'axios'
const response = await api.post('/api/auth/login', { email, password });
```

### Update AuthContext

Update your AuthContext to use the API configuration:

```javascript
import api from '../config/api';

// Replace axios calls with api calls
const response = await api.post('/api/auth/login', { email, password });
```

## Part 4: Testing Your Deployment

### Test Backend

1. Visit your Render service URL
2. Test API endpoints:
   - `GET /api/test` - Should return a test message
   - `POST /api/auth/register` - Test user registration

### Test Frontend

1. Visit your Vercel app URL
2. Test all functionality:
   - User registration/login
   - Email configuration
   - Sending emails
   - Viewing history

## Part 5: Custom Domain (Optional)

### For Vercel (Frontend)

1. Go to your Vercel project settings
2. Click "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

### For Render (Backend)

1. Go to your Render service settings
2. Click "Custom Domains"
3. Add your API subdomain (e.g., api.yourdomain.com)
4. Update your frontend environment variables

## Troubleshooting

### Common Issues

1. **CORS Errors**: Make sure CORS_ORIGIN is set correctly on Render
2. **API Not Found**: Verify REACT_APP_API_URL is correct
3. **Build Failures**: Check that all dependencies are in package.json
4. **Database Connection**: Verify MongoDB Atlas connection string and IP whitelist

### Logs

- **Render**: Check logs in your service dashboard
- **Vercel**: Check function logs in your project dashboard

### Environment Variables

Make sure all environment variables are set correctly:

**Render (Backend)**:
- NODE_ENV=production
- MONGODB_URI
- JWT_SECRET
- CORS_ORIGIN

**Vercel (Frontend)**:
- REACT_APP_API_URL

## Security Considerations

1. Never commit `.env` files
2. Use strong JWT secrets
3. Regularly rotate API keys
4. Monitor your application logs
5. Set up proper MongoDB Atlas security rules

## Performance Optimization

1. Enable gzip compression on Render
2. Use Vercel's built-in CDN
3. Optimize images and assets
4. Implement proper caching strategies

## Monitoring

1. Set up Render service monitoring
2. Use Vercel Analytics
3. Monitor MongoDB Atlas performance
4. Set up error tracking (e.g., Sentry)

---

## Quick Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] MongoDB Atlas cluster created
- [ ] Backend deployed on Render
- [ ] Environment variables set on Render
- [ ] Frontend deployed on Vercel
- [ ] Environment variables set on Vercel
- [ ] API calls updated to use configured instance
- [ ] CORS properly configured
- [ ] All functionality tested
- [ ] Custom domains configured (optional)

Your BulkMailer application should now be live and accessible to users worldwide!