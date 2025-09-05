import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  Settings, 
  Key, 
  Mail, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft,
  ExternalLink,
  Copy,
  Eye,
  AlertTriangle,
  Info
} from 'lucide-react';
import { toast } from 'react-toastify';

const AppPasswordGuide = ({ isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(new Set());

  const steps = [
    {
      id: 0,
      title: "Enable 2-Factor Authentication",
      description: "First, you need to enable 2FA on your Google account",
      icon: <Shield className="w-8 h-8" />,
      content: (
        <div className="space-y-4">
          <div className="bg-blue-900/30 border border-blue-700 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Info className="w-5 h-5 text-blue-400 mt-0.5" />
              <div>
                <p className="text-blue-300 font-medium">Why 2FA is Required</p>
                <p className="text-blue-200 text-sm mt-1">
                  Google requires 2-Factor Authentication to be enabled before you can create app passwords for security reasons.
                </p>
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <h4 className="text-white font-semibold">Steps to Enable 2FA:</h4>
            <ol className="list-decimal list-inside space-y-2 text-gray-300">
              <li>Go to your Google Account settings</li>
              <li>Click on "Security" in the left sidebar</li>
              <li>Under "Signing in to Google", click "2-Step Verification"</li>
              <li>Follow the setup process to add your phone number</li>
              <li>Verify your phone number with the code sent via SMS</li>
            </ol>
          </div>
          
          <button
            onClick={() => window.open('https://myaccount.google.com/security', '_blank')}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Open Google Security Settings</span>
          </button>
        </div>
      )
    },
    {
      id: 1,
      title: "Access App Passwords",
      description: "Navigate to the App Passwords section in your Google account",
      icon: <Settings className="w-8 h-8" />,
      content: (
        <div className="space-y-4">
          <div className="space-y-3">
            <h4 className="text-white font-semibold">How to Find App Passwords:</h4>
            <ol className="list-decimal list-inside space-y-2 text-gray-300">
              <li>Stay in your Google Account Security page</li>
              <li>Look for "2-Step Verification" section</li>
              <li>Scroll down and click on "App passwords"</li>
              <li>You may need to sign in again for security</li>
            </ol>
          </div>
          
          <div className="bg-yellow-900/30 border border-yellow-700 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-5 h-5 text-yellow-400 mt-0.5" />
              <div>
                <p className="text-yellow-300 font-medium">Can't Find App Passwords?</p>
                <p className="text-yellow-200 text-sm mt-1">
                  If you don't see "App passwords", make sure 2-Step Verification is fully enabled and try refreshing the page.
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-700 rounded-lg p-4">
            <img 
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDQwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjMzc0MTUxIiByeD0iOCIvPgo8dGV4dCB4PSIyMDAiIHk9IjEwMCIgZmlsbD0iIzlDQTNBRiIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjE0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+R29vZ2xlIFNlY3VyaXR5IFBhZ2UgU2NyZWVuc2hvdDwvdGV4dD4KPC9zdmc+"
              alt="Google Security Page"
              className="w-full rounded"
            />
            <p className="text-gray-400 text-sm mt-2 text-center">
              Example of where to find App Passwords in Google Security settings
            </p>
          </div>
        </div>
      )
    },
    {
      id: 2,
      title: "Generate App Password",
      description: "Create a new app password specifically for email applications",
      icon: <Key className="w-8 h-8" />,
      content: (
        <div className="space-y-4">
          <div className="space-y-3">
            <h4 className="text-white font-semibold">Creating the App Password:</h4>
            <ol className="list-decimal list-inside space-y-2 text-gray-300">
              <li>Click on "Select app" dropdown</li>
              <li>Choose "Mail" from the list</li>
              <li>Click on "Select device" dropdown</li>
              <li>Choose "Other (Custom name)"</li>
              <li>Enter a name like "BulkMailer" or "Email Campaign Tool"</li>
              <li>Click "Generate"</li>
            </ol>
          </div>
          
          <div className="bg-green-900/30 border border-green-700 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-green-400 mt-0.5" />
              <div>
                <p className="text-green-300 font-medium">Pro Tip</p>
                <p className="text-green-200 text-sm mt-1">
                  Use a descriptive name for your app password so you can easily identify it later if needed.
                </p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: "Copy Your Password",
      description: "Save the generated 16-character app password",
      icon: <Copy className="w-8 h-8" />,
      content: (
        <div className="space-y-4">
          <div className="space-y-3">
            <h4 className="text-white font-semibold">Important Steps:</h4>
            <ol className="list-decimal list-inside space-y-2 text-gray-300">
              <li>Google will display a 16-character password</li>
              <li>Copy this password immediately</li>
              <li>Store it securely (you won't see it again)</li>
              <li>Click "Done" when finished</li>
            </ol>
          </div>
          
          <div className="bg-red-900/30 border border-red-700 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-5 h-5 text-red-400 mt-0.5" />
              <div>
                <p className="text-red-300 font-medium">Important Warning</p>
                <p className="text-red-200 text-sm mt-1">
                  This password will only be shown once! Make sure to copy it before clicking "Done".
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-700 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Example password format:</span>
              <code className="bg-gray-800 text-green-400 px-3 py-1 rounded font-mono">
                abcd efgh ijkl mnop
              </code>
            </div>
            <p className="text-gray-400 text-sm mt-2">
              The password will be 16 characters, usually displayed in groups of 4
            </p>
          </div>
        </div>
      )
    },
    {
      id: 4,
      title: "Use in BulkMailer",
      description: "Enter the app password in your email configuration",
      icon: <Mail className="w-8 h-8" />,
      content: (
        <div className="space-y-4">
          <div className="space-y-3">
            <h4 className="text-white font-semibold">Final Steps:</h4>
            <ol className="list-decimal list-inside space-y-2 text-gray-300">
              <li>Go to the "Email Settings" tab in BulkMailer</li>
              <li>Enter your Gmail address</li>
              <li>Paste the 16-character app password (not your regular Gmail password)</li>
              <li>Fill in your name and other details</li>
              <li>Click "Test Configuration" to verify</li>
              <li>Save your configuration</li>
            </ol>
          </div>
          
          <div className="bg-blue-900/30 border border-blue-700 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Info className="w-5 h-5 text-blue-400 mt-0.5" />
              <div>
                <p className="text-blue-300 font-medium">Security Note</p>
                <p className="text-blue-200 text-sm mt-1">
                  Never use your regular Gmail password. Always use the app-specific password you just generated.
                </p>
              </div>
            </div>
          </div>
          
          <button
            onClick={() => {
              onClose();
              // You can add logic here to navigate to email settings tab
            }}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300"
          >
            Go to Email Settings
          </button>
        </div>
      )
    }
  ];

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCompletedSteps(prev => new Set([...prev, currentStep]));
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const goToStep = (stepIndex) => {
    setCurrentStep(stepIndex);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-gray-800 border border-gray-700 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Gmail App Password Setup Guide</h2>
                <p className="text-blue-100 mt-1">
                  Step-by-step guide to create an app password for secure email sending
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/20 rounded-full transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          <div className="flex h-[600px]">
            {/* Sidebar - Steps Navigation */}
            <div className="w-80 bg-gray-900 border-r border-gray-700 p-6 overflow-y-auto">
              <h3 className="text-white font-semibold mb-4">Setup Steps</h3>
              <div className="space-y-2">
                {steps.map((step, index) => (
                  <button
                    key={step.id}
                    onClick={() => goToStep(index)}
                    className={`w-full text-left p-3 rounded-lg transition-all duration-200 ${
                      currentStep === index
                        ? 'bg-blue-600 text-white'
                        : completedSteps.has(index)
                        ? 'bg-green-900/50 text-green-300 border border-green-700'
                        : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-full ${
                        currentStep === index
                          ? 'bg-white/20'
                          : completedSteps.has(index)
                          ? 'bg-green-700'
                          : 'bg-gray-700'
                      }`}>
                        {completedSteps.has(index) ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : (
                          React.cloneElement(step.icon, { className: "w-4 h-4" })
                        )}
                      </div>
                      <div>
                        <div className="font-medium text-sm">{step.title}</div>
                        <div className="text-xs opacity-75">{step.description}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col">
              <div className="flex-1 p-6 overflow-y-auto">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="bg-blue-600 p-3 rounded-full">
                      {steps[currentStep].icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">
                        {steps[currentStep].title}
                      </h3>
                      <p className="text-gray-400">
                        {steps[currentStep].description}
                      </p>
                    </div>
                  </div>
                  
                  {steps[currentStep].content}
                </motion.div>
              </div>

              {/* Navigation Footer */}
              <div className="border-t border-gray-700 p-6">
                <div className="flex items-center justify-between">
                  <button
                    onClick={prevStep}
                    disabled={currentStep === 0}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                      currentStep === 0
                        ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                        : 'bg-gray-700 text-white hover:bg-gray-600'
                    }`}
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>

                  <div className="flex items-center space-x-2">
                    {steps.map((_, index) => (
                      <div
                        key={index}
                        className={`w-2 h-2 rounded-full transition-colors ${
                          index === currentStep
                            ? 'bg-blue-500'
                            : completedSteps.has(index)
                            ? 'bg-green-500'
                            : 'bg-gray-600'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    onClick={nextStep}
                    disabled={currentStep === steps.length - 1}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                      currentStep === steps.length - 1
                        ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    <span>Next</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default AppPasswordGuide;