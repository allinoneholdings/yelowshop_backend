const productVariationSchema = new mongoose.Schema({
  product_id: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  sku: { type: String, unique: true },
  stock_quantity: Number,
  price: Number,
  attributes: { type: Object } // flexible JSON for size, color, etc.
});

export default mongoose.model("ProductVariation", productVariationSchema);
