const mongoose = require('mongoose');

const storySchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  fullStory: {
    type: String,
    required: true
  },
  location: {
    lat: {
      type: Number,
      required: true
    },
    lng: {
      type: Number,
      required: true
    },
    address: {
      type: String,
      required: true
    }
  },
  media: {
    type: String,
    default: 'https://via.placeholder.com/400x300?text=Story+Image'
  },
  verified: {
    type: Boolean,
    default: false
  },
  totalDonations: {
    type: Number,
    default: 0
  },
  goalAmount: {
    type: Number,
    required: true
  },
  donorCount: {
    type: Number,
    default: 0
  },
  urgency: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  category: {
    type: String,
    enum: ['nutrition', 'shelter', 'water', 'education', 'medical', 'elderly', 'disaster', 'clothing', 'training', 'family'],
    default: 'other'
  },
  beneficiaries: {
    type: Number,
    default: 0
  },
  organization: {
    type: String,
    default: ''
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  },
  dateCreated: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Story', storySchema);
