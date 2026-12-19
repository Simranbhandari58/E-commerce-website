import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  boutiqueName: {
    type: String,
    required: [true, 'Boutique name is required'],
    trim: true,
    maxlength: [150, 'Boutique name cannot exceed 150 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
  },
  phone: {
    type: String,
    trim: true
  },
  country: {
    type: String,
    required: [true, 'Country is required'],
    default: 'UK'
  },
  designInterest: [{
    type: String,
    trim: true
  }],
  designCodes: [{
    type: String,
    uppercase: true,
    trim: true
  }],
  quantity: {
    type: Number,
    min: [1, 'Quantity must be at least 1']
  },
  message: {
    type: String,
    maxlength: [2000, 'Message cannot exceed 2000 characters']
  },
  customizationRequest: {
    customColors: { type: Boolean, default: false },
    customPrints: { type: Boolean, default: false },
    privateLabel: { type: Boolean, default: false },
    details: String
  },
  status: {
    type: String,
    enum: ['new', 'contacted', 'quoted', 'negotiating', 'converted', 'closed'],
    default: 'new'
  },
  assignedTo: String,
  followUpDate: Date,
  notes: String,
  source: {
    type: String,
    enum: ['website', 'email', 'phone', 'trade_show', 'referral', 'social_media'],
    default: 'website'
  }
}, {
  timestamps: true
});

enquirySchema.index({ email: 1 });
enquirySchema.index({ boutiqueName: 1 });
enquirySchema.index({ status: 1 });
enquirySchema.index({ createdAt: -1 });
enquirySchema.index({ country: 1 });

export default mongoose.model('Enquiry', enquirySchema);