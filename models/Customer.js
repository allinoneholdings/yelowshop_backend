import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({
  user_id: { type: String, required: true, unique: true },
  user_name: String,
  first_name: String,
  last_name: String,
  email: { type: String, unique: true, required: true },
  phone_no: String,
  image: String,
  password: { type: String, required: true, select: false }, // Add password field
  is_active: { type: Boolean, default: true },
  created_at: { type: Date, default: Date.now }
});

export default mongoose.model("Customer", customerSchema);
