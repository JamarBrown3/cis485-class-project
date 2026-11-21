import mongoose from "mongoose";

// One document per product, loaded from data/catalog.json by `npm run seed`.
const catalogSchema = new mongoose.Schema(
  {
    code: String,
    name: String,
    description: String,
    price: Number,
    quantity: Number,
    image: String,
  },
  { collection: "catalog" },
);

// Products are looked up by code (solopage, add to cart), and codes are unique.
catalogSchema.index({ code: 1 }, { unique: true });

export default mongoose.model("Catalog", catalogSchema);
