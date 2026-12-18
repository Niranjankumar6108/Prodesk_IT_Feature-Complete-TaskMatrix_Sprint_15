
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 80
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },

  password: {
    type: String,
    required: true,
    select: false
  },

  // Subscription details
  plan: {
    type: String,
    enum: ['free', 'pro'],
    default: 'free'
  },

  planActivatedAt: {
    type: Date,
    default: null
  },

  lastPaymentId: {
    type: String,
    default: null
  },

  lastPaymentOrderId: {
    type: String,
    default: null
  }

}, { timestamps: true });

export default mongoose.models.User ||
  mongoose.model('User', userSchema);
