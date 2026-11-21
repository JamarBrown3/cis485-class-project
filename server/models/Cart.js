import mongoose from "mongoose";

// One document per user per product in their cart.
// name, price and image are copied from the catalog when the item is added.
const cartSchema = new mongoose.Schema(
  {
    userid: String,
    code: String,
    name: String,
    price: Number,
    quantity: Number,
    image: String,
  },
  { collection: "cart" },
);

// A user can't end up with two rows for the same product:
// adding it again raises the quantity instead.
cartSchema.index({ userid: 1, code: 1 }, { unique: true });

export default mongoose.model("Cart", cartSchema);
