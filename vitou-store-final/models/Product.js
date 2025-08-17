import mongoose from 'mongoose';
const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  price: { type: Number, required: true },
  image: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});
export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
