import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  TrendingUp, 
  Target, 
  CheckCircle, 
  XCircle, 
  BarChart3,
  PieChart,
  Activity,
  Zap,
  AlertCircle,
  HelpCircle,
  Settings,
  Send,
  Eye
} from 'lucide-react';
import api from '../config/api';

const InteractiveDashboard = ({ onTabChange, onShowGuide }) => {
  const [stats, setStats] = useState({
    totalSent: 0,
    delivered: 0,
    failed: 0,
    openRate: 0,
    clickRate: 0,
    recentCampaigns: []
  });
  const [loading, setLoading] = useState(true);
  const [selectedTimeframe, setSelectedTimeframe] = useState('7d');

  useEffect(() => {
    fetchDashboardData();
  }, [selectedTimeframe]);

  const fetchDashboardData = async () => {
    try {
      // Simulate API call - replace with actual endpoint
      const response = await api.get(`/api/dashboard/stats?timeframe=${selectedTimeframe}`);
      setStats(response.data);
    } catch (error) {
      // Mock data for demonstration
      setStats({
        totalSent: 1234,
        delivered: 1156,
        failed: 78,
        openRate: 24.5,
        clickRate: 3.2,
        recentCampaigns: [
          { id: 1, subject: 'Welcome Newsletter', sent: 150, delivered: 145, date: '2024-01-15' },
          { id: 2, subject: 'Product Launch', sent: 300, delivered: 285, date: '2024-01-14' },
          { id: 3, subject: 'Weekly Update', sent: 200, delivered: 195, date: '2024-01-13' }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  const quickActions = [
    {
      title: 'Send New Campaign',
      description: 'Create and send a new email campaign',
      icon: <Send className="w-6 h-6" />,
      color: 'from-blue-600 to-purple-600',
      action: () => onTabChange('send')
    },
    {
      title: 'Email Settings',
      description: 'Configure your email credentials',
      icon: <Settings className="w-6 h-6" />,
      color: 'from-green-600 to-teal-600',
      action: () => onTabChange('config')
    },
    {
      title: 'View History',
      description: 'Check your campaign history',
      icon: <Eye className="w-6 h-6" />,
      color: 'from-purple-600 to-pink-600',
      action: () => onTabChange('history')
    },
    {
      title: 'Setup Guide',
      description: 'Learn how to create Gmail app password',
      icon: <HelpCircle className="w-6 h-6" />,
      color: 'from-orange-600 to-red-600',
      action: onShowGuide
    }
  ];

  const timeframes = [
    { value: '24h', label: 'Last 24 Hours' },
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard Overview</h1>
          <p className="text-gray-400">Monitor your email campaigns and performance</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <select
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e.target.value)}
            className="bg-gray-800 border border-gray-700 text-white px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            {timeframes.map(tf => (
              <option key={tf.value} value={tf.value}>{tf.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
        {quickActions.map((action, index) => (
          <motion.button
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={action.action}
            className="bg-gray-800 border border-gray-700 rounded-xl p-3 sm:p-6 hover:border-blue-500 transition-all duration-300 group text-left"
          >
            <div className={`bg-gradient-to-r ${action.color} p-3 rounded-lg inline-block mb-4 group-hover:scale-110 transition-transform`}>
              {action.icon}
            </div>
            <h3 className="text-white font-semibold mb-2 text-sm sm:text-base">{action.title}</h3>
            <p className="text-gray-400 text-xs sm:text-sm hidden sm:block">{action.description}</p>
          </motion.button>
        ))}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-800 border border-gray-700 rounded-xl p-3 sm:p-6 hover:border-blue-500 transition-colors"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-xs sm:text-sm">Total Sent</p>
              <p className="text-lg sm:text-2xl font-bold text-white">{stats.totalSent.toLocaleString()}</p>
            </div>
            <Mail className="w-6 h-6 sm:w-8 sm:h-8 text-blue-500" />
          </div>
          <div className="mt-4 flex items-center">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-500 text-xs sm:text-sm">+12% from last period</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gray-800 border border-gray-700 rounded-xl p-6 hover:border-green-500 transition-colors"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Delivered</p>
              <p className="text-2xl font-bold text-white">{stats.delivered.toLocaleString()}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
          <div className="mt-4">
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full" 
                style={{ width: `${(stats.delivered / stats.totalSent) * 100}%` }}
              ></div>
            </div>
            <span className="text-gray-400 text-sm mt-1">
              {((stats.delivered / stats.totalSent) * 100).toFixed(1)}% delivery rate
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gray-800 border border-gray-700 rounded-xl p-6 hover:border-red-500 transition-colors"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Failed</p>
              <p className="text-2xl font-bold text-white">{stats.failed}</p>
            </div>
            <XCircle className="w-8 h-8 text-red-500" />
          </div>
          <div className="mt-4">
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className="bg-red-500 h-2 rounded-full" 
                style={{ width: `${(stats.failed / stats.totalSent) * 100}%` }}
              ></div>
            </div>
            <span className="text-gray-400 text-sm mt-1">
              {((stats.failed / stats.totalSent) * 100).toFixed(1)}% failure rate
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gray-800 border border-gray-700 rounded-xl p-6 hover:border-yellow-500 transition-colors"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Open Rate</p>
              <p className="text-2xl font-bold text-white">{stats.openRate}%</p>
            </div>
            <Activity className="w-8 h-8 text-yellow-500" />
          </div>
          <div className="mt-4 flex items-center">
            <div className={`w-2 h-2 rounded-full mr-2 ${stats.openRate > 20 ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
            <span className={`text-sm ${stats.openRate > 20 ? 'text-green-500' : 'text-yellow-500'}`}>
              {stats.openRate > 20 ? 'Good' : 'Average'} performance
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gray-800 border border-gray-700 rounded-xl p-6 hover:border-purple-500 transition-colors"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Click Rate</p>
              <p className="text-2xl font-bold text-white">{stats.clickRate}%</p>
            </div>
            <Target className="w-8 h-8 text-purple-500" />
          </div>
          <div className="mt-4 flex items-center">
            <Zap className="w-4 h-4 text-purple-500 mr-1" />
            <span className="text-purple-500 text-sm">Industry average: 2.5%</span>
          </div>
        </motion.div>
      </div>

      {/* Recent Campaigns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-gray-800 border border-gray-700 rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white">Recent Campaigns</h3>
            <BarChart3 className="w-5 h-5 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            {stats.recentCampaigns.map((campaign, index) => (
              <div key={campaign.id} className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
                <div>
                  <h4 className="text-white font-medium">{campaign.subject}</h4>
                  <p className="text-gray-400 text-sm">{new Date(campaign.date).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-white font-semibold">{campaign.delivered}/{campaign.sent}</p>
                  <p className="text-gray-400 text-sm">
                    {((campaign.delivered / campaign.sent) * 100).toFixed(1)}% delivered
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Performance Chart Placeholder */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-gray-800 border border-gray-700 rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white">Performance Trends</h3>
            <PieChart className="w-5 h-5 text-gray-400" />
          </div>
          
          <div className="h-64 flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400">Chart visualization coming soon</p>
              <p className="text-gray-500 text-sm">Track your email performance over time</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tips and Recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border border-blue-700 rounded-xl p-6"
      >
        <div className="flex items-start space-x-4">
          <div className="bg-blue-600 p-3 rounded-full">
            <AlertCircle className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white mb-2">Quick Tips</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-300">
              <div>
                <h4 className="font-medium text-blue-300 mb-1">Improve Open Rates</h4>
                <p className="text-sm">Use compelling subject lines and send at optimal times (9-11 AM)</p>
              </div>
              <div>
                <h4 className="font-medium text-green-300 mb-1">Reduce Bounce Rate</h4>
                <p className="text-sm">Regularly clean your email list and verify addresses before sending</p>
              </div>
              <div>
                <h4 className="font-medium text-purple-300 mb-1">Increase Engagement</h4>
                <p className="text-sm">Personalize your emails and include clear call-to-action buttons</p>
              </div>
              <div>
                <h4 className="font-medium text-yellow-300 mb-1">Avoid Spam Filters</h4>
                <p className="text-sm">Avoid excessive caps, exclamation marks, and spam trigger words</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default InteractiveDashboard;