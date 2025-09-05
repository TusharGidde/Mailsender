const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
const Email = require('../models/Email');
const User = require('../models/User');
const auth = require('../middleware/auth');

// Create transporter with user's email config
const createTransporter = (emailConfig, decryptedPassword) => {
  return nodemailer.createTransport({
    service: 'gmail',
    host: emailConfig.smtpHost,
    port: emailConfig.smtpPort,
    secure: false,
    auth: {
      user: emailConfig.senderEmail,
      pass: decryptedPassword,
    },
    tls: {
      rejectUnauthorized: false
    }
  });
};

// @route   POST /api/emails/send
// @desc    Send bulk emails
router.post('/send', auth, async (req, res) => {
  try {
    const { subject, message, emails } = req.body;

    if (!subject || !message || !emails || emails.length === 0) {
      return res.status(400).json({ error: 'Subject, message, and emails are required' });
    }

    // Check if user has configured email settings
    if (!req.user.emailConfig || !req.user.emailConfig.isConfigured) {
      return res.status(400).json({ 
        error: 'Please configure your email settings first',
        requiresEmailConfig: true 
      });
    }

    // Create email record
    const emailRecord = new Email({
      subject,
      message,
      recipients: emails.map(email => ({ email })),
      totalRecipients: emails.length,
      userId: req.user._id,
    });

    await emailRecord.save();

    // Get full user document to access decryption method
    const user = await User.findById(req.user._id);
    
    // Get email password and create transporter
    const emailPassword = user.getEmailPassword();
    if (!emailPassword) {
      return res.status(500).json({ 
        error: 'Email password not found. Please reconfigure your email settings.',
        emailConfigError: true
      });
    }

    const transporter = createTransporter(user.emailConfig, emailPassword);
    const results = [];

    // Test transporter connection first
    try {
      await transporter.verify();
      console.log('SMTP connection verified successfully');
    } catch (error) {
      console.error('SMTP connection failed:', error);
      return res.status(500).json({ 
        error: 'Failed to connect to your email service. Please check your email configuration.',
        emailConfigError: true
      });
    }

    for (let i = 0; i < emails.length; i++) {
      const email = emails[i];
      try {
        console.log(`Sending email to: ${email}`);
        await transporter.sendMail({
          from: `${user.emailConfig.senderName || user.name} <${user.emailConfig.senderEmail}>`,
          to: email,
          subject: subject,
          text: message,
        });

        emailRecord.recipients[i].status = 'sent';
        emailRecord.recipients[i].sentAt = new Date();
        emailRecord.sentCount += 1;
        results.push({ email, status: 'sent' });
        console.log(`✓ Email sent successfully to ${email}`);
      } catch (error) {
        console.error(`✗ Failed to send email to ${email}:`, error.message);
        emailRecord.recipients[i].status = 'failed';
        emailRecord.recipients[i].error = error.message;
        emailRecord.failedCount += 1;
        results.push({ email, status: 'failed', error: error.message });
      }
    }

    await emailRecord.save();

    // Update user stats
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { 
        emailsSent: emailRecord.sentCount,
        campaignsCreated: 1
      }
    });

    res.json({
      success: true,
      results,
      summary: {
        total: emails.length,
        sent: emailRecord.sentCount,
        failed: emailRecord.failedCount,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   GET /api/emails/history
// @desc    Get email history
router.get('/history', auth, async (req, res) => {
  try {
    const emails = await Email.find({ userId: req.user._id }).sort({ createdAt: -1 }).limit(10);
    res.json(emails);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   POST /api/emails/config
// @desc    Configure user's email settings
router.post('/config', auth, async (req, res) => {
  try {
    const { senderEmail, senderPassword, senderName, smtpHost, smtpPort } = req.body;

    if (!senderEmail) {
      return res.status(400).json({ error: 'Sender email is required' });
    }

    // Get current user with email config
    const currentUser = await User.findById(req.user._id);
    const isUpdate = currentUser.emailConfig && currentUser.emailConfig.isConfigured;

    // If updating and no new password provided, use existing password
    let passwordToUse = senderPassword;
    if (isUpdate && !senderPassword) {
      passwordToUse = currentUser.getEmailPassword();
      if (!passwordToUse) {
        return res.status(400).json({ error: 'Password is required for new configuration' });
      }
    } else if (!isUpdate && !senderPassword) {
      return res.status(400).json({ error: 'Password is required for new configuration' });
    }

    // Test the email configuration
    const testConfig = {
      senderEmail,
      senderName: senderName || req.user.name,
      smtpHost: smtpHost || 'smtp.gmail.com',
      smtpPort: smtpPort || 587
    };

    const transporter = createTransporter(testConfig, passwordToUse);
    
    try {
      await transporter.verify();
      console.log('Email configuration verified successfully');
    } catch (error) {
      console.error('Email configuration test failed:', error);
      return res.status(400).json({ 
        error: 'Failed to verify email configuration. Please check your credentials.',
        details: error.message
      });
    }

    // Prepare update object
    const emailConfigUpdate = {
      senderEmail,
      senderName: senderName || req.user.name,
      smtpHost: smtpHost || 'smtp.gmail.com',
      smtpPort: smtpPort || 587,
      isConfigured: true
    };

    // Only update password if a new one was provided
    if (senderPassword) {
      emailConfigUpdate.senderPassword = senderPassword; // Store directly for now
    } else if (isUpdate) {
      // Keep existing password
      emailConfigUpdate.senderPassword = currentUser.emailConfig.senderPassword;
    }

    // Update user's email configuration
    await User.findByIdAndUpdate(req.user._id, {
      emailConfig: emailConfigUpdate
    });

    res.json({ 
      success: true, 
      message: isUpdate ? 'Email configuration updated successfully!' : 'Email configuration saved successfully!' 
    });
  } catch (error) {
    console.error('Email config error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   GET /api/emails/config
// @desc    Get user's email configuration
router.get('/config', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    
    if (!user.emailConfig || !user.emailConfig.isConfigured) {
      return res.json({ 
        isConfigured: false,
        message: 'Email configuration not set up yet' 
      });
    }

    res.json({
      isConfigured: true,
      config: {
        senderEmail: user.emailConfig.senderEmail,
        senderName: user.emailConfig.senderName,
        smtpHost: user.emailConfig.smtpHost,
        smtpPort: user.emailConfig.smtpPort,
        // Don't send password back for security
      }
    });
  } catch (error) {
    console.error('Get email config error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   GET /api/emails/test
// @desc    Test user's email configuration
router.get('/test', auth, async (req, res) => {
  try {
    // Get full user document from database to access methods
    const user = await User.findById(req.user._id);
    
    if (!user.emailConfig || !user.emailConfig.isConfigured) {
      return res.status(400).json({ 
        error: 'Please configure your email settings first' 
      });
    }
    
    // Get email password for testing
    const emailPassword = user.getEmailPassword();
    if (!emailPassword) {
      return res.status(500).json({ 
        success: false,
        error: 'Email password not found. Please reconfigure your email settings.'
      });
    }

    const transporter = createTransporter(user.emailConfig, emailPassword);
    
    try {
      await transporter.verify();
      res.json({ 
        success: true, 
        message: 'Your email configuration is working perfectly!',
        config: {
          senderEmail: user.emailConfig.senderEmail,
          senderName: user.emailConfig.senderName,
          smtpHost: user.emailConfig.smtpHost,
          smtpPort: user.emailConfig.smtpPort
        }
      });
    } catch (error) {
      console.error('SMTP verification failed:', error);
      res.status(500).json({ 
        success: false, 
        error: 'Email configuration test failed: ' + error.message,
        code: error.code
      });
    }
  } catch (error) {
    console.error('Test route error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   GET /api/emails/debug
// @desc    Debug encryption/decryption (no auth needed for testing)
router.get('/debug', async (req, res) => {
  try {
    const { encrypt, decrypt } = require('../utils/encryption');
    
    // Test encryption/decryption
    const testPassword = 'testpassword123';
    const encrypted = encrypt(testPassword);
    const decrypted = decrypt(encrypted);
    
    console.log('Test password:', testPassword);
    console.log('Encrypted:', encrypted);
    console.log('Decrypted:', decrypted);
    
    res.json({
      encryptionTest: {
        original: testPassword,
        encrypted: encrypted,
        decrypted: decrypted,
        success: testPassword === decrypted
      },
      environment: {
        hasEncryptionKey: !!process.env.ENCRYPTION_KEY,
        keyLength: process.env.ENCRYPTION_KEY ? process.env.ENCRYPTION_KEY.length : 0
      }
    });
  } catch (error) {
    console.error('Debug error:', error);
    res.status(500).json({ error: error.message, stack: error.stack });
  }
});

module.exports = router;