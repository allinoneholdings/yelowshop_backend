const categorySchema = new mongoose.Schema({
  category_name: { type: String, required: true },
  description: String
});

export default mongoose.model("Category", categorySchema);
