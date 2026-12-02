import mongoose from 'mongoose';
export const Product = mongoose.model('Product', new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 150 },
  sku: { type: String, required: true, unique: true, trim: true, uppercase: true, maxlength: 80 },
  category: { type: String, required: true, trim: true, maxlength: 80 },
  price: { type: Number, required: true, min: 0, validate: Number.isFinite },
  description: { type: String, trim: true, maxlength: 2000 },
  image: { type: String, default: '' }
}, { timestamps: true }));
