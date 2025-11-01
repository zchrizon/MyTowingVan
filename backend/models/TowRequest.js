const mongoose = require('mongoose');

const TowRequestSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  driver: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'in_progress', 'completed', 'cancelled'],
    default: 'pending'
  },
  category: {
    type: String,
    enum: ['standard', 'flatbed', 'heavy_duty', 'motorcycle', 'emergency'],
    required: true
  },
  pickupLocation: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number],
      required: true
    },
    address: {
      type: String,
      required: true
    }
  },
  dropoffLocation: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number],
      required: true
    },
    address: {
      type: String,
      required: true
    }
  },
  scheduledTime: {
    type: Date,
    default: null
  },
  vehiclePhotos: [{
    type: String
  }],
  notes: {
    type: String
  },
  price: {
    type: Number,
    default: 0
  },
  estimatedArrivalTime: {
    type: Date
  },
  actualArrivalTime: {
    type: Date
  },
  completionTime: {
    type: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

// Index for geospatial queries
TowRequestSchema.index({ 'pickupLocation': '2dsphere' });
TowRequestSchema.index({ 'dropoffLocation': '2dsphere' });

module.exports = mongoose.model('TowRequest', TowRequestSchema);