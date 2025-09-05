# BulkMailer Frontend

React frontend for the BulkMailer application with modern dark theme and interactive features.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- npm or yarn

### Installation
```bash
npm install
```

### Environment Variables
Create a `.env.local` file:
```env
REACT_APP_API_URL=http://localhost:5000
GENERATE_SOURCEMAP=false
```

For production, create `.env.production`:
```env
REACT_APP_API_URL=https://your-backend-api.onrender.com
GENERATE_SOURCEMAP=false
```

### Development
```bash
npm start
```

### Build for Production
```bash
npm run build
```

## ✨ Features

### 🎨 UI/UX
- Modern dark theme
- Responsive design
- Smooth animations with Framer Motion
- Interactive dashboard
- Step-by-step Gmail setup guide

### 📧 Email Management
- Bulk email sending interface
- Email configuration with Gmail integration
- Campaign history and analytics
- Real-time performance tracking

### 🔒 Security
- JWT-based authentication
- Secure API communication
- Protected routes

## 🚀 Deployment

### Vercel Deployment
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Set root directory to 'frontend'
# Add environment variables in Vercel dashboard
```

### Manual Vercel Deployment
1. Go to [Vercel Dashboard](https://vercel.com)
2. Import your GitHub repository
3. Set root directory to `frontend`
4. Configure environment variables
5. Deploy

## 📁 Project Structure
```
frontend/
├── public/             # Static files
├── src/
│   ├── components/     # React components
│   ├── config/         # Configuration files
│   ├── context/        # React context
│   └── App.js          # Main app component
├── package.json        # Dependencies
└── tailwind.config.js  # Tailwind CSS config
```

## 🎨 Components

### Main Components
- `App.js` - Main application component
- `LandingPage.js` - Landing page with features
- `InteractiveDashboard.js` - Analytics dashboard
- `AppPasswordGuide.js` - Step-by-step Gmail setup

### Email Components
- `EmailForm.js` - Bulk email sending form
- `EmailConfig.js` - Gmail configuration
- `EmailHistory.js` - Campaign history

### UI Components
- `Navbar.js` - Navigation bar
- `AuthModal.js` - Authentication modal

## 🛠️ Tech Stack
- React 18
- Tailwind CSS
- Framer Motion
- Lucide React (icons)
- React Router
- Axios
- React Toastify