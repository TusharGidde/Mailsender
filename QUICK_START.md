# 🚀 BulkMailer Quick Start Guide

Get your BulkMailer application up and running in minutes!

## 🎯 Option 1: Deploy to Production (Recommended)

### Step 1: Prepare Your Code
```bash
# Run the deployment preparation script
deploy.bat  # On Windows
# or
./deploy.sh  # On Mac/Linux
```

### Step 2: Deploy Backend to Render
1. Go to [Render.com](https://render.com) and sign up
2. Click "New" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name**: `bulkmailer-backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add environment variables:
   ```
   NODE_ENV=production
   MONGODB_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_super_secret_jwt_key_here
   CORS_ORIGIN=https://your-vercel-app.vercel.app
   ```

### Step 3: Deploy Frontend to Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Follow prompts:
# - Set root directory to: client
# - Framework: Create React App
```

Or use [Vercel Dashboard](https://vercel.com):
1. Import your GitHub repository
2. Set root directory to `client`
3. Add environment variable:
   ```
   REACT_APP_API_URL=https://your-render-service.onrender.com
   ```

### Step 4: Set Up MongoDB Atlas
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free cluster
3. Create database user
4. Whitelist all IPs (0.0.0.0/0)
5. Get connection string and add to Render environment variables

## 🏠 Option 2: Run Locally

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- Gmail account with 2FA

### Quick Setup
```bash
# Clone and install
git clone <your-repo-url>
cd bulkmailer
npm install
cd client && npm install && cd ..

# Create .env file
echo "MONGODB_URI=mongodb://localhost:27017/bulk-email-sender" > .env
echo "JWT_SECRET=your_super_secret_key_here" >> .env

# Start development
npm run dev
```

Visit `http://localhost:3000`

## 📧 Gmail Setup (Required)

### Enable 2FA and Create App Password
1. **Enable 2-Factor Authentication**:
   - Go to [Google Account Security](https://myaccount.google.com/security)
   - Enable 2-Step Verification

2. **Create App Password**:
   - Go to Security → App passwords
   - Select "Mail" and "Other (Custom name)"
   - Enter "BulkMailer"
   - Copy the 16-character password

3. **Use in BulkMailer**:
   - Go to "Email Settings" tab
   - Enter your Gmail address
   - Use the app password (not your regular password)
   - Test configuration

## 🎉 You're Ready!

Your BulkMailer application is now ready to send bulk emails professionally!

### Next Steps:
1. **Register** your account
2. **Configure** your Gmail settings
3. **Send** your first campaign
4. **Monitor** performance on the dashboard

## 🆘 Need Help?

- **Built-in Guide**: Use the step-by-step Gmail setup guide in the app
- **Documentation**: Check [README.md](./README.md) and [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
- **Issues**: Open a GitHub issue

---

**Happy Email Campaigning! 📧✨**