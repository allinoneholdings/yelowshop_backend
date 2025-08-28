// models/ShippingMethod.js
import mongoose from "mongoose";

const shippingMethodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  cost: {
    type: Number,
    required: true,
    min: 0,
  },
  estimatedDelivery: {
    type: String, // e.g. "3-5 days"
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, { timestamps: true });

const ShippingMethod = mongoose.model("ShippingMethod", shippingMethodSchema);
export default ShippingMethod;