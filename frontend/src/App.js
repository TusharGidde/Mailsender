import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { motion } from 'framer-motion';
import { AuthProvider, useAuth } from './context/AuthContext';
import LandingPage from './components/LandingPage';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import EmailForm from './components/EmailForm';
import EmailHistory from './components/EmailHistory';
import EmailConfig from './components/EmailConfig';
import InteractiveDashboard from './components/InteractiveDashboard';
import AppPasswordGuide from './components/AppPasswordGuide';
import { Mail, Settings, Clock, BarChart3 } from 'lucide-react';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showAppPasswordGuide, setShowAppPasswordGuide] = useState(false);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleShowGuide = () => {
    setShowAppPasswordGuide(true);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8">
        <div className="max-w-7xl mx-auto">
          {/* Tab Navigation */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center mb-4 sm:mb-8 overflow-x-auto"
          >
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-1 flex flex-nowrap min-w-max sm:min-w-0">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`px-3 sm:px-6 lg:px-8 py-2 sm:py-3 m-0.5 sm:m-1 rounded-lg font-medium transition-all duration-200 text-xs sm:text-sm whitespace-nowrap ${
                  activeTab === 'dashboard'
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'text-gray-400 hover:text-white hover:bg-gray-700'
                }`}
              >
                <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4 inline mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Dashboard</span>
                <span className="sm:hidden">Stats</span>
              </button>
              <button
                onClick={() => setActiveTab('send')}
                className={`px-3 sm:px-6 lg:px-8 py-2 sm:py-3 m-0.5 sm:m-1 rounded-lg font-medium transition-all duration-200 text-xs sm:text-sm whitespace-nowrap ${
                  activeTab === 'send'
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'text-gray-400 hover:text-white hover:bg-gray-700'
                }`}
              >
                <Mail className="w-3 h-3 sm:w-4 sm:h-4 inline mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Send Emails</span>
                <span className="sm:hidden">Send</span>
              </button>
              <button
                onClick={() => setActiveTab('config')}
                className={`px-3 sm:px-6 lg:px-8 py-2 sm:py-3 m-0.5 sm:m-1 rounded-lg font-medium transition-all duration-200 text-xs sm:text-sm whitespace-nowrap ${
                  activeTab === 'config'
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'text-gray-400 hover:text-white hover:bg-gray-700'
                }`}
              >
                <Settings className="w-3 h-3 sm:w-4 sm:h-4 inline mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Email Settings</span>
                <span className="sm:hidden">Settings</span>
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`px-3 sm:px-6 lg:px-8 py-2 sm:py-3 m-0.5 sm:m-1 rounded-lg font-medium transition-all duration-200 text-xs sm:text-sm whitespace-nowrap ${
                  activeTab === 'history'
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'text-gray-400 hover:text-white hover:bg-gray-700'
                }`}
              >
                <Clock className="w-3 h-3 sm:w-4 sm:h-4 inline mr-1 sm:mr-2" />
                History
              </button>
            </div>
          </motion.div>

          {/* Tab Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'dashboard' && (
              <InteractiveDashboard 
                onTabChange={handleTabChange}
                onShowGuide={handleShowGuide}
              />
            )}
            {activeTab === 'send' && (
              <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-2xl">
                <EmailForm />
              </div>
            )}
            {activeTab === 'config' && (
              <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-2xl">
                <EmailConfig onShowGuide={handleShowGuide} />
              </div>
            )}
            {activeTab === 'history' && (
              <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-2xl">
                <EmailHistory />
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* App Password Guide Modal */}
      <AppPasswordGuide 
        isOpen={showAppPasswordGuide}
        onClose={() => setShowAppPasswordGuide(false)}
      />
    </div>
  );
};

const AppContent = () => {
  const { isAuthenticated, loading } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navbar onAuthClick={() => setShowAuthModal(true)} />
      <Routes>
        <Route 
          path="/" 
          element={<LandingPage onGetStarted={() => setShowAuthModal(true)} />}
        />
        <Route 
          path="/dashboard" 
          element={
            isAuthenticated ? (
              <Dashboard />
            ) : (
              <Navigate to="/" replace />
            )
          } 
        />
      </Routes>
      
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <AppContent />
          <ToastContainer
            position="top-right"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="dark"
          />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;