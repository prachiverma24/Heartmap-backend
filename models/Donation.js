const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  storyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Story',
    required: true,
    index: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  donorName: {
    type: String,
    trim: true,
  },
  email: {
    type: String,
    trim: true,
  },
  anonymous: {
    type: Boolean,
    default: false
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  message: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Donation', donationSchema);
