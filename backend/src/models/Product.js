import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  designCode: {
    type: String,
    required: [true, 'Design code is required'],
    unique: true,
    uppercase: true,
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },
  fabric: {
    type: String,
    required: [true, 'Fabric is required'],
    default: 'Cotton Canvas Duck'
  },
  sizes: [{
    size: {
      type: String,
      enum: ['16x16', '18x18', '20x20', '40cm', '45cm', '50cm'],
      required: true
    },
    dimensions: {
      inches: String,
      cm: String
    },
    stock: {
      type: Number,
      default: 0,
      min: 0
    }
  }],
  moq: {
    type: Number,
    required: [true, 'MOQ is required'],
    default: 10,
    min: [1, 'MOQ must be at least 1']
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative']
  },
  currency: {
    type: String,
    default: 'GBP'
  },
  images: [{
    url: {
      type: String,
      required: true
    },
    alt: String,
    isPrimary: {
      type: Boolean,
      default: false
    }
  }],
  category: {
    type: String,
    enum: ['Heritage', 'Peacock', 'Floral', 'Animal', 'Traditional', 'Geometric', 'Infinity', 'Camel', 'Elephant'],
    required: true
  },
  craftTechniques: [{
    type: String,
    enum: ['Hand Embroidery', 'Beadwork', 'Pearl Work', 'Zardozi', 'Thread Work', 'Mirror Work']
  }],
  tags: [String],
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  weight: {
    type: Number,
    default: 0.3
  },
  customizationOptions: {
    customColors: { type: Boolean, default: true },
    customPrints: { type: Boolean, default: true },
    privateLabel: { type: Boolean, default: true }
  }
}, {
  timestamps: true
});

productSchema.index({ category: 1 });
productSchema.index({ isActive: 1, isFeatured: 1 });
productSchema.index({ name: 'text', description: 'text', tags: 'text' });

export default mongoose.model('Product', productSchema);