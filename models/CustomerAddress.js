const customerAddressSchema = new mongoose.Schema({
  type: { type: String, enum: ["home", "work"], default: "home" },
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true },
  province: String,
  district: String,
  street_name: String,
  postal_code: String,
  first_name: String,
  last_name: String,
});

export default mongoose.model("CustomerAddress", customerAddressSchema);
