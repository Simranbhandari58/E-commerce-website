import mongoose from "mongoose";

const sizeSchema = new mongoose.Schema(
  {
    label: { type: String, required: true },
    cm: { type: String, required: true },
    price: { type: Number, required: true }
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, trim: true },
    designNumber: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, index: true },
    categorySlug: { type: String, required: true, index: true },
    colorway: { type: String, required: true },
    fabric: { type: String, required: true },
    craft: [{ type: String }],
    sizes: [sizeSchema],
    moq: { type: String, required: true },
    image: { type: String, required: true },
    featured: { type: Boolean, default: false },
    shortDesc: { type: String, required: true },
    description: { type: String, required: true }
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
