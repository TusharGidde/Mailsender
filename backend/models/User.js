const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { encrypt, decrypt } = require('../utils/encryption');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
  },
  emailsSent: {
    type: Number,
    default: 0,
  },
  campaignsCreated: {
    type: Number,
    default: 0,
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  // Email configuration for sending emails
  emailConfig: {
    senderEmail: {
      type: String,
      trim: true,
    },
    senderPassword: {
      type: String,
    },
    senderName: {
      type: String,
      trim: true,
    },
    smtpHost: {
      type: String,
      default: 'smtp.gmail.com',
    },
    smtpPort: {
      type: Number,
      default: 587,
    },
    isConfigured: {
      type: Boolean,
      default: false,
    }
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Hash password before saving
UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
UserSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Method to get email password (temporarily without encryption)
UserSchema.methods.getEmailPassword = function() {
  if (this.emailConfig && this.emailConfig.senderPassword) {
    console.log('Getting password for user:', this._id);
    return this.emailConfig.senderPassword;
  }
  console.log('No email config or password found for user:', this._id);
  return null;
};

module.exports = mongoose.model('User', UserSchema);