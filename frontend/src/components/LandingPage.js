import React from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Users, 
  Zap, 
  Target, 
  TrendingUp, 
  Shield, 
  Clock, 
  BarChart3,
  ArrowRight,
  CheckCircle,
  Star
} from 'lucide-react';

const LandingPage = ({ onGetStarted }) => {
  const features = [
    {
      icon: <Mail className="w-8 h-8" />,
      title: "Bulk Email Sending",
      description: "Send thousands of emails with just one click. Perfect for marketing campaigns and outreach."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Cold Email Outreach",
      description: "Reach out to recruiters, clients, and prospects with personalized cold email campaigns."
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Marketing Campaigns",
      description: "Launch powerful marketing campaigns to promote your products and services effectively."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Newsletter Distribution",
      description: "Keep your subscribers engaged with regular newsletters and updates."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Event Invitations",
      description: "Send event invitations, webinar announcements, and meeting requests in bulk."
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Analytics & Tracking",
      description: "Track email delivery rates, success metrics, and campaign performance."
    }
  ];

  const useCases = [
    {
      title: "Job Seekers",
      description: "Send your resume to multiple recruiters and hiring managers simultaneously",
      icon: "👔"
    },
    {
      title: "Marketers",
      description: "Launch product campaigns, promotional offers, and brand awareness emails",
      icon: "📈"
    },
    {
      title: "Entrepreneurs",
      description: "Reach potential investors, partners, and customers with your pitch",
      icon: "🚀"
    },
    {
      title: "Event Organizers",
      description: "Send invitations, updates, and reminders to your event attendees",
      icon: "🎉"
    },
    {
      title: "Sales Teams",
      description: "Conduct cold outreach to prospects and follow up with leads",
      icon: "💼"
    },
    {
      title: "Content Creators",
      description: "Distribute newsletters, updates, and exclusive content to subscribers",
      icon: "✍️"
    }
  ];

  const stats = [
    { number: "10K+", label: "Emails Sent Daily" },
    { number: "500+", label: "Active Users" },
    { number: "95%", label: "Delivery Rate" },
    { number: "24/7", label: "Support" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
        <div className="relative container mx-auto px-4 py-12 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center bg-blue-900/50 text-blue-300 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-blue-800"
            >
              <Star className="w-4 h-4 mr-2" />
              #1 Bulk Email Solution
            </motion.div>
            
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold text-white mb-6">
              Send{' '}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Thousands
              </span>{' '}
              of Emails in{' '}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Seconds
              </span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              The most powerful bulk email platform for marketers, recruiters, and businesses. 
              Send personalized campaigns, track performance, and grow your reach effortlessly.
            </p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <button
                onClick={onGetStarted}
                className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 flex items-center justify-center w-full sm:w-auto"
              >
                Get Started Free
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="text-gray-300 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg hover:bg-gray-800 border border-gray-700 transition-colors flex items-center justify-center w-full sm:w-auto">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Watch Demo
              </button>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-20 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-20"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 1 }}
          className="absolute top-40 right-20 w-16 h-16 bg-purple-200 rounded-full opacity-20"
        />
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Powerful Features for Every Need
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Everything you need to run successful email campaigns and reach your audience effectively
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-800 border border-gray-700 p-8 rounded-2xl hover:border-blue-500 transition-all group"
              >
                <div className="text-blue-400 mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 bg-gray-800">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Perfect for Every Professional
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Whether you're job hunting, marketing, or building relationships, our platform adapts to your needs
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-700 to-gray-800 p-8 rounded-2xl border border-gray-600 hover:border-blue-500 transition-colors"
              >
                <div className="text-4xl mb-4">{useCase.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {useCase.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {useCase.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Transform Your Email Outreach?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Join thousands of professionals who trust our platform for their email campaigns
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={onGetStarted}
                className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-colors flex items-center justify-center"
              >
                Start Your Free Trial
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>
            
            <div className="flex items-center justify-center mt-8 space-x-6 text-blue-200">
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                No Credit Card Required
              </div>
              <div className="flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                100% Secure
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;