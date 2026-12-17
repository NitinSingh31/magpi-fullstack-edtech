import mongoose from 'mongoose';

const curriculumRateSchema = new mongoose.Schema({
  key: { type: String, required: true, trim: true },
  name: { type: String, required: true, trim: true },
  tag: { type: String, default: '', trim: true },
  baseRate: { type: Number, required: true, min: 1 }
}, { _id: false });

const tierSchema = new mongoose.Schema({
  key: { type: String, required: true, trim: true },
  name: { type: String, required: true, trim: true },
  multiplier: { type: Number, required: true, min: 0.1 },
  desc: { type: String, default: '', trim: true }
}, { _id: false });

const commitmentSchema = new mongoose.Schema({
  hours: { type: Number, required: true, min: 1 },
  label: { type: String, required: true, trim: true },
  totalMonth: { type: Number, required: true, min: 1 },
  discountPercent: { type: Number, default: 0, min: 0, max: 90 },
  tag: { type: String, default: '', trim: true },
  popular: { type: Boolean, default: false }
}, { _id: false });

const pricingConfigSchema = new mongoose.Schema({
  key: {
    type: String,
    required: true,
    unique: true,
    default: 'default'
  },
  currencySymbol: {
    type: String,
    default: '$',
    trim: true
  },
  curriculums: {
    type: [curriculumRateSchema],
    default: []
  },
  tiers: {
    type: [tierSchema],
    default: []
  },
  commitments: {
    type: [commitmentSchema],
    default: []
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  updatedBy: {
    type: String,
    default: 'admin'
  }
});

export const PricingConfig = mongoose.models.PricingConfig || mongoose.model('PricingConfig', pricingConfigSchema);
