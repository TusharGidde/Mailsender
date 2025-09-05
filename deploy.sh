#!/bin/bash

echo "🚀 Starting BulkMailer Deployment Process..."

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Make sure you're in the project root directory."
    exit 1
fi

# Install all dependencies
echo "📦 Installing all dependencies..."
npm run install:all

# Build frontend for production
echo "🏗️  Building frontend for production..."
npm run build

echo "✅ Build completed successfully!"
echo ""
echo "📁 Project Structure:"
echo "   📂 backend/     - Node.js API server"
echo "   📂 frontend/    - React application"
echo ""
echo "📋 Next steps for deployment:"
echo ""
echo "🔧 Backend Deployment (Render):"
echo "1. Go to https://render.com"
echo "2. Create new Web Service"
echo "3. Connect your GitHub repo"
echo "4. Set root directory to 'backend'"
echo "5. Set build command: npm install"
echo "6. Set start command: npm start"
echo "7. Add environment variables:"
echo "   - NODE_ENV=production"
echo "   - MONGODB_URI=your_mongodb_connection_string"
echo "   - JWT_SECRET=your_secret_key"
echo "   - CORS_ORIGIN=https://your-vercel-app.vercel.app"
echo ""
echo "🎨 Frontend Deployment (Vercel):"
echo "1. Run: cd frontend && npx vercel"
echo "2. Or go to https://vercel.com and import your repo"
echo "3. Set root directory to 'frontend'"
echo "4. Add environment variable:"
echo "   - REACT_APP_API_URL=https://your-render-service.onrender.com"
echo ""
echo "🎉 Your BulkMailer app is ready for deployment!"