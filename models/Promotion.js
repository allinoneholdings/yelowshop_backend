import mongoose from "mongoose";

const promotionSchema = new mongoose.Schema({
  staff_id: { type: mongoose.Schema.Types.ObjectId, ref: "Staff" },
  name: String,
  discount_type: { type: String, enum: ["percentage", "fixed"] },
  discount_value: Number,
  coupon_code: String,
  start_date: Date,
  end_date: Date
});

export const Promotion = mongoose.model("Promotion", promotionSchema);

const bannerSchema = new mongoose.Schema({
  staff_id: { type: mongoose.Schema.Types.ObjectId, ref: "Staff" },
  promotion_id: { type: mongoose.Schema.Types.ObjectId, ref: "Promotion" },
  title: String,
  image: String,
  link_url: String,
  is_active: { type: Boolean, default: true }
});

export const Banner = mongoose.model("Banner", bannerSchema);
