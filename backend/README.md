# BulkMailer Backend API

Node.js/Express backend for the BulkMailer application.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)

### Installation
```bash
npm install
```

### Environment Variables
Create a `.env` file:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/bulk-email-sender
JWT_SECRET=your_super_secret_jwt_key_here
CORS_ORIGIN=http://localhost:3000
```

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Email Management
- `GET /api/emails/config` - Get email configuration
- `POST /api/emails/config` - Save email configuration
- `GET /api/emails/test` - Test email configuration
- `POST /api/emails/send` - Send bulk emails
- `GET /api/emails/history` - Get email history

### System
- `GET /api/health` - Health check

## 🚀 Deployment

### Render Deployment
1. Push to GitHub
2. Create Web Service on Render
3. Set root directory to `backend`
4. Configure environment variables
5. Deploy

### Environment Variables for Production
```
NODE_ENV=production
PORT=10000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_jwt_key_here
CORS_ORIGIN=https://your-frontend-domain.vercel.app
```

## 📁 Project Structure
```
backend/
├── middleware/     # Custom middleware
├── models/         # MongoDB models
├── routes/         # API routes
├── utils/          # Utility functions
├── server.js       # Main server file
└── package.json    # Dependencies
```