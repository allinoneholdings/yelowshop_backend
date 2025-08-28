const productSchema = new mongoose.Schema({
  category_id: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
  title: String,
  description: String,
  quantity: Number,
  price: Number,
});

export default mongoose.model("Product", productSchema);
