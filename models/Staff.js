// models/Staff.js
import mongoose from "mongoose";

const staffSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  role: {
    type: String,
    enum: ["Admin", "Manager", "Support", "Delivery"],
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  phone: {
    type: String,
  },
}, { timestamps: true });

const Staff = mongoose.model("Staff", staffSchema);
export default Staff;
