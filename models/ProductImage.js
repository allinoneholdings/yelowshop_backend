const productImageSchema = new mongoose.Schema({
  product_id: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  image_url: String
});

export default mongoose.model("ProductImage", productImageSchema);
