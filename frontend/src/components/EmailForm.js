import React, { useState } from 'react';
import api from '../config/api';
import { toast } from 'react-toastify';

const EmailForm = () => {
  const [formData, setFormData] = useState({
    subject: '',
    message: '',
    emails: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.subject || !formData.message || !formData.emails) {
      toast.error('Please fill in all fields');
      return;
    }

    // Parse emails from textarea
    const emailList = formData.emails
      .split('\n')
      .map(email => email.trim())
      .filter(email => email && email.includes('@'));

    if (emailList.length === 0) {
      toast.error('Please provide valid email addresses');
      return;
    }

    setLoading(true);

    try {
      const response = await api.post('/api/emails/send', {
        subject: formData.subject,
        message: formData.message,
        emails: emailList,
      });

      const { summary } = response.data;
      toast.success(
        `Emails sent! ${summary.sent} successful, ${summary.failed} failed`
      );

      // Reset form
      setFormData({
        subject: '',
        message: '',
        emails: '',
      });
    } catch (error) {
      const errorData = error.response?.data;
      
      if (errorData?.requiresEmailConfig) {
        toast.error('Please configure your email settings first. Go to Email Settings tab.');
      } else if (errorData?.emailConfigError) {
        toast.error('Email configuration error. Please check your settings in Email Settings tab.');
      } else {
        toast.error(errorData?.error || 'Failed to send emails');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
            Email Subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400 text-sm sm:text-base"
            placeholder="Enter email subject"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
            Email Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={4}
            className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400 text-sm sm:text-base sm:rows-6"
            placeholder="Enter your email message"
          />
        </div>

        <div>
          <label htmlFor="emails" className="block text-sm font-medium text-gray-300 mb-2">
            Email Addresses (one per line)
          </label>
          <textarea
            id="emails"
            name="emails"
            value={formData.emails}
            onChange={handleChange}
            rows={6}
            className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400 text-sm sm:text-base sm:rows-8"
            placeholder="user1@example.com&#10;user2@example.com&#10;user3@example.com"
          />
          <p className="text-sm text-gray-400 mt-1">
            Enter one email address per line
          </p>
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 sm:py-4 px-4 sm:px-6 rounded-lg font-medium text-white transition-colors text-sm sm:text-base ${
            loading
              ? 'bg-gray-600 cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800'
          }`}
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Sending Emails...
            </div>
          ) : (
            'Send Emails'
          )}
        </button>
      </form>
    </div>
  );
};

export default EmailForm;