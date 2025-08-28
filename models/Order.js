import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
  productVariation_id: { type: mongoose.Schema.Types.ObjectId, ref: "ProductVariation" },
  quantity: Number,
  price: Number
});

const orderSchema = new mongoose.Schema({
  customer_id: { type: mongoose.Schema.Types.ObjectId, ref: "Customer" },
  customer_address_id: { type: mongoose.Schema.Types.ObjectId, ref: "CustomerAddress" },
  shipping_method_id: { type: mongoose.Schema.Types.ObjectId, ref: "ShippingMethod" },
  status: { type: String, enum: ["pending", "paid", "shipped", "delivered", "cancelled"], default: "pending" },
  total_amount: Number,
  tracking_no: String,
  order_time: { type: Date, default: Date.now },
  items: [orderItemSchema]
});

export default mongoose.model("Order", orderSchema);
