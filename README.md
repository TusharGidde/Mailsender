# 📧 BulkMailer - Professional Email Campaign Platform

A modern, full-stack MERN application for sending bulk emails with a beautiful dark-themed interface and comprehensive email management features.

![BulkMailer Dashboard](https://via.placeholder.com/800x400/1f2937/ffffff?text=BulkMailer+Dashboard)

## ✨ Features

### 🎯 Core Functionality
- **Bulk Email Sending**: Send thousands of emails with one click
- **Gmail Integration**: Secure Gmail app password authentication
- **Campaign Management**: Track and manage email campaigns
- **Real-time Analytics**: Monitor delivery rates, open rates, and performance
- **Email History**: Complete history of sent campaigns with detailed stats

### 🎨 User Experience
- **Modern Dark Theme**: Beautiful, professional dark interface
- **Interactive Dashboard**: Comprehensive analytics and quick actions
- **Step-by-Step Guide**: Built-in Gmail app password setup tutorial
- **Responsive Design**: Works perfectly on all devices
- **Smooth Animations**: Framer Motion powered transitions

### 🔒 Security & Privacy
- **JWT Authentication**: Secure user authentication
- **Password Encryption**: Encrypted storage of email credentials
- **App Password Support**: Uses Gmail app passwords (not regular passwords)
- **Secure API**: Protected routes and data validation

## 🚀 Live Demo

- **Frontend**: [https://your-app.vercel.app](https://your-app.vercel.app)
- **Backend API**: [https://your-api.onrender.com](https://your-api.onrender.com)

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **Lucide React** - Beautiful icon library
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **React Toastify** - Toast notifications

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **Nodemailer** - Email sending library
- **bcryptjs** - Password hashing

### Deployment
- **Vercel** - Frontend hosting
- **Render** - Backend hosting
- **MongoDB Atlas** - Database hosting

## 📋 Prerequisites

Before you begin, ensure you have:

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or Atlas)
- Gmail account with 2FA enabled
- Git

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/bulkmailer.git
cd bulkmailer
```

### 2. Install Dependencies

```bash
# Install all dependencies (both frontend and backend)
npm run install:all

# Or install separately
npm run backend:install
npm run frontend:install
```

### 3. Environment Configuration

Create `backend/.env`:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/bulk-email-sender

# JWT Secret (use a long, random string)
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random

# Server Configuration
PORT=5000
NODE_ENV=development

# CORS (for production)
CORS_ORIGIN=http://localhost:3000
```

Create `frontend/.env.local`:

```env
REACT_APP_API_URL=http://localhost:5000
GENERATE_SOURCEMAP=false
```

### 4. Start Development Servers

```bash
# Start both frontend and backend
npm run dev

# Or start them separately
npm run backend:dev  # Backend only
npm run frontend:dev # Frontend only
```

Visit `http://localhost:3000` to see the application.

## 📱 Usage Guide

### 1. User Registration
- Create an account with your email and password
- Secure JWT-based authentication

### 2. Email Configuration
- Go to "Email Settings" tab
- Follow the built-in step-by-step guide to create Gmail app password
- Configure your Gmail credentials securely

### 3. Send Bulk Emails
- Navigate to "Send Emails" tab
- Enter subject and message
- Add recipient email addresses (one per line)
- Click "Send Emails" to start the campaign

### 4. Monitor Performance
- View real-time analytics on the dashboard
- Track delivery rates, open rates, and click rates
- Review campaign history and performance metrics

## 🚀 Deployment

### Quick Deployment

1. **Prepare for deployment:**
   ```bash
   ./deploy.sh  # On Unix/Mac
   # Or manually run the build commands
   ```

2. **Deploy Backend to Render:**
   - Push code to GitHub
   - Create new Web Service on Render
   - Connect GitHub repository
   - Set environment variables
   - Deploy

3. **Deploy Frontend to Vercel:**
   ```bash
   npx vercel
   ```
   - Or use Vercel dashboard
   - Import GitHub repository
   - Set root directory to `client`
   - Configure environment variables

### Detailed Deployment Guide

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for comprehensive deployment instructions.

## 🔐 Gmail App Password Setup

The application includes a built-in step-by-step guide, but here's a quick overview:

1. **Enable 2FA** on your Gmail account
2. **Go to** Google Account → Security → App passwords
3. **Generate** a new app password for "Mail"
4. **Use** the 16-character password in BulkMailer (not your regular Gmail password)

## 📊 API Endpoints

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
- `GET /api/health` - Health check endpoint

## 🎨 Screenshots

### Dashboard
![Dashboard](https://via.placeholder.com/800x500/1f2937/ffffff?text=Interactive+Dashboard)

### Email Configuration
![Email Config](https://via.placeholder.com/800x500/1f2937/ffffff?text=Email+Configuration)

### App Password Guide
![Guide](https://via.placeholder.com/800x500/1f2937/ffffff?text=Step-by-Step+Guide)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
2. Review the built-in app password setup guide
3. Open an issue on GitHub
4. Contact support at your-email@example.com

## 🙏 Acknowledgments

- **React Team** for the amazing framework
- **Tailwind CSS** for the utility-first CSS framework
- **Framer Motion** for smooth animations
- **Vercel** and **Render** for excellent hosting platforms
- **MongoDB Atlas** for database hosting

## 📈 Roadmap

- [ ] Email templates system
- [ ] Advanced analytics and reporting
- [ ] Email scheduling functionality
- [ ] A/B testing for campaigns
- [ ] Integration with other email providers
- [ ] Mobile app development
- [ ] Team collaboration features
- [ ] Advanced segmentation tools

---

**Made with ❤️ by [Your Name]**

⭐ Star this repository if you found it helpful!