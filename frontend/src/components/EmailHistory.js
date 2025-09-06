import React, { useState, useEffect } from 'react';
import api from '../config/api';

const EmailHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await api.get('/api/emails/history');
      setHistory(response.data);
    } catch (error) {
      console.error('Failed to fetch history:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) {
    return (
      <div className="p-4 sm:p-8 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
        <p className="mt-4 text-gray-400">Loading history...</p>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">Email History</h2>
      
      {history.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">No email history found</p>
        </div>
      ) : (
        <div className="space-y-4 sm:space-y-6">
          {history.map((email) => (
            <div key={email._id} className="border border-gray-600 bg-gray-700 rounded-lg p-4 sm:p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {email.subject}
                  </h3>
                  <p className="text-sm text-gray-400">
                    {formatDate(email.createdAt)}
                  </p>
                </div>
                <div className="text-right">
                  <div className="flex space-x-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-400">
                        {email.sentCount}
                      </div>
                      <div className="text-xs text-gray-400">Sent</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-red-400">
                        {email.failedCount}
                      </div>
                      <div className="text-xs text-gray-400">Failed</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-300">
                        {email.totalRecipients}
                      </div>
                      <div className="text-xs text-gray-400">Total</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-600 rounded-lg p-4 mb-4">
                <p className="text-gray-200 whitespace-pre-wrap">
                  {email.message}
                </p>
              </div>
              
              <div className="w-full bg-gray-600 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{
                    width: `${(email.sentCount / email.totalRecipients) * 100}%`,
                  }}
                ></div>
              </div>
              <p className="text-sm text-gray-400 mt-2">
                Success rate: {Math.round((email.sentCount / email.totalRecipients) * 100)}%
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EmailHistory;