import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User, Server, Shield, CheckCircle, AlertCircle, Eye, EyeOff } from 'lucide-react';
import api from '../config/api';
import { toast } from 'react-toastify';

const EmailConfig = ({ onConfigured, onShowGuide }) => {
  const [config, setConfig] = useState({
    senderEmail: '',
    senderPassword: '',
    senderName: '',
    smtpHost: 'smtp.gmail.com',
    smtpPort: 587,
  });
  const [loading, setLoading] = useState(false);
  const [testing, setTesting] = useState(false);
  const [isConfigured, setIsConfigured] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    checkExistingConfig();
  }, []);

  const checkExistingConfig = async () => {
    try {
      const response = await api.get('/api/emails/config');
      if (response.data.isConfigured) {
        setIsConfigured(true);
        setConfig(prev => ({
          ...prev,
          ...response.data.config,
          senderPassword: '' // Don't populate password for security
        }));
      }
    } catch (error) {
      console.error('Failed to check email config:', error);
    }
  };

  const handleChange = (e) => {
    setConfig({
      ...config,
      [e.target.name]: e.target.value,
    });
  };

  const testConfiguration = async () => {
    // If already configured and no new password entered, just test existing config
    if (isConfigured && !config.senderPassword) {
      setTesting(true);
      try {
        const response = await api.get('/api/emails/test');
        
        if (response.data.success) {
          toast.success('Email configuration verified successfully!');
        }
      } catch (error) {
        toast.error(error.response?.data?.error || 'Configuration test failed');
      } finally {
        setTesting(false);
      }
      return;
    }

    // For new configuration or password update, need email and password
    if (!config.senderEmail || !config.senderPassword) {
      toast.error('Please enter email and password first');
      return;
    }

    setTesting(true);
    try {
      // First save the config, then test
      await api.post('/api/emails/config', config);
      const response = await api.get('/api/emails/test');
      
      if (response.data.success) {
        toast.success('Email configuration verified successfully!');
        setIsConfigured(true);
        setConfig(prev => ({ ...prev, senderPassword: '' })); // Clear password field
        if (onConfigured) onConfigured();
      }
    } catch (error) {
      toast.error(error.response?.data?.error || 'Configuration test failed');
    } finally {
      setTesting(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // If already configured and no new password, just update other fields
    if (isConfigured && !config.senderPassword) {
      const configToSend = { ...config };
      delete configToSend.senderPassword; // Don't send empty password
      
      setLoading(true);
      try {
        const response = await api.post('/api/emails/config', configToSend);
        
        if (response.data.success) {
          toast.success('Email configuration updated successfully!');
        }
      } catch (error) {
        toast.error(error.response?.data?.error || 'Failed to update configuration');
      } finally {
        setLoading(false);
      }
      return;
    }

    // For new configuration or password update, require email and password
    if (!config.senderEmail || !config.senderPassword) {
      toast.error('Please enter email and password');
      return;
    }

    setLoading(true);
    try {
      const response = await api.post('/api/emails/config', config);
      
      if (response.data.success) {
        toast.success('Email configuration saved successfully!');
        setIsConfigured(true);
        setConfig(prev => ({ ...prev, senderPassword: '' })); // Clear password field
        if (onConfigured) onConfigured();
      }
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to save configuration');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800 border border-gray-700 rounded-2xl shadow-xl overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 sm:p-6 text-white">
          <div className="flex items-center space-x-3">
            <div className="bg-white/20 p-3 rounded-full">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Email Configuration</h2>
              <p className="text-blue-100">
                Configure your email settings to send bulk emails
              </p>
            </div>
          </div>
        </div>

        {/* Status */}
        {isConfigured && (
          <div className="bg-green-900/50 border-l-4 border-green-400 p-4">
            <div className="flex items-center">
              <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
              <div>
                <p className="text-green-300 font-medium">Email configuration is active</p>
                <p className="text-green-400 text-sm">You can now send bulk emails</p>
              </div>
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="p-6 bg-blue-900/30 border-b border-gray-700">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-blue-400 mt-0.5" />
              <div className="text-sm text-blue-300">
                <p className="font-medium mb-2">Gmail App Password Setup:</p>
                <ol className="list-decimal list-inside space-y-1 text-blue-200">
                  <li>Enable 2-Factor Authentication on your Gmail account</li>
                  <li>Go to Google Account → Security → App passwords</li>
                  <li>Generate a new app password for "Mail"</li>
                  <li>Use the 16-character password below (not your regular Gmail password)</li>
                </ol>
              </div>
            </div>
            {onShowGuide && (
              <button
                type="button"
                onClick={onShowGuide}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap"
              >
                Step-by-Step Guide
              </button>
            )}
          </div>
        </div>

        {/* Form */}
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Your Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="email"
                    name="senderEmail"
                    value={config.senderEmail}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
                    placeholder="your-email@gmail.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Sender Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    name="senderName"
                    value={config.senderName}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
                    placeholder="Your Name"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                App Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="senderPassword"
                  value={config.senderPassword}
                  onChange={handleChange}
                  className="w-full pl-10 pr-12 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
                  placeholder={isConfigured ? "Leave blank to keep current password" : "16-character app password"}
                  required={!isConfigured}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  SMTP Host
                </label>
                <div className="relative">
                  <Server className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    name="smtpHost"
                    value={config.smtpHost}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
                    placeholder="smtp.gmail.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  SMTP Port
                </label>
                <input
                  type="number"
                  name="smtpPort"
                  value={config.smtpPort}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
                  placeholder="587"
                />
              </div>
            </div>

            <div className="flex space-x-4">
              <button
                type="button"
                onClick={testConfiguration}
                disabled={testing || !config.senderEmail}
                className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-300 ${
                  testing || !config.senderEmail
                    ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    : 'bg-yellow-600 text-white hover:bg-yellow-700 hover:shadow-lg'
                }`}
              >
                {testing ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Testing...
                  </div>
                ) : (
                  'Test Configuration'
                )}
              </button>

              <button
                type="submit"
                disabled={loading || !config.senderEmail}
                className={`flex-1 py-3 px-4 rounded-lg font-semibold text-white transition-all duration-300 ${
                  loading || !config.senderEmail
                    ? 'bg-gray-600 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-lg hover:shadow-blue-500/25'
                }`}
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Saving...
                  </div>
                ) : (
                  'Save Configuration'
                )}
              </button>
            </div>
          </form>

          {/* Security Note */}
          <div className="mt-6 p-4 bg-gray-700 border border-gray-600 rounded-lg">
            <div className="flex items-start space-x-3">
              <Shield className="w-5 h-5 text-gray-400 mt-0.5" />
              <div className="text-sm text-gray-300">
                <p className="font-medium text-gray-200 mb-1">Security & Privacy</p>
                <p>Your email credentials are encrypted and stored securely. We never store your regular Gmail password, only the app-specific password you generate.</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default EmailConfig;