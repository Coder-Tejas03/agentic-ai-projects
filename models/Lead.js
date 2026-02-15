const mongoose = require('mongoose');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\d{10}$/;

const leadSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required.'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required.'],
    unique: true,
    lowercase: true,
    match: [EMAIL_REGEX, 'Please provide a valid email address.'],
  },
  phone: {
    type: String,
    required: [true, 'Phone is required.'],
    match: [PHONE_REGEX, 'Phone number must be exactly 10 digits.'],
  },
  interest: {
    type: String,
    enum: {
      values: ['Festive Gifting', 'Daily Snacking', 'Health Conscious'],
      message: 'Interest must be one of: Festive Gifting, Daily Snacking, Health Conscious.',
    },
    required: [true, 'Interest is required.'],
  },
  userAgent: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Lead', leadSchema);
