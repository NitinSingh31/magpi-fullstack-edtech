import mongoose from 'mongoose';

const facultySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    default: 'stem',
    trim: true,
    lowercase: true
  },
  role: {
    type: String,
    required: true,
    trim: true
  },
  degree: {
    type: String,
    default: '',
    trim: true
  },
  rating: {
    type: Number,
    default: 4.98
  },
  reviews: {
    type: Number,
    default: 50
  },
  hours: {
    type: String,
    default: '1,000+ hrs',
    trim: true
  },
  avatar: {
    type: String,
    default: ''
  },
  tags: {
    type: [String],
    default: []
  },
  reviewSnippet: {
    type: String,
    default: '',
    trim: true
  },
  parent: {
    type: String,
    default: '',
    trim: true
  },
  order: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export const Faculty = mongoose.models.Faculty || mongoose.model('Faculty', facultySchema);
