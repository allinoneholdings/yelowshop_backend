import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  order_id: { type: mongoose.Schema.Types.ObjectId, ref: "Order" },
  amount: Number,
  payment_method: { type: String, enum: ["card", "cash", "paypal"] },
  transaction_id: String,
  status: { type: String, enum: ["pending", "completed", "failed"], default: "pending" },
  payment_date: { type: Date, default: Date.now }
});

export default mongoose.model("Payment", paymentSchema);
