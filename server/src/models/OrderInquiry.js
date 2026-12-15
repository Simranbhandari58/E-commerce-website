import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
  {
    productId: { type: String, required: true },
    name: { type: String, required: true },
    designNumber: { type: String, required: true },
    sizeLabel: { type: String, required: true },
    price: { type: Number, required: true },
    qty: { type: Number, required: true, min: 1 }
  },
  { _id: false }
);

const orderInquirySchema = new mongoose.Schema(
  {
    orderRef: { type: String, required: true, unique: true },
    buyerName: { type: String, required: true, trim: true },
    buyerEmail: { type: String, required: true, trim: true },
    notes: { type: String, default: "", trim: true },
    items: { type: [orderItemSchema], required: true },
    subtotal: { type: Number, required: true, min: 0 }
  },
  { timestamps: true }
);

export default mongoose.model("OrderInquiry", orderInquirySchema);
