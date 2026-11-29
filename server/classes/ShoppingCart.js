import Cart from "../models/Cart.js";
import Catalog from "../models/Catalog.js";
import { currentPrice } from "../config/sale.js";

// making a class called ShoppingCart that handles the shoping cart operations

export default class ShoppingCart {
  constructor(userId) {
    this.userId = userId;
    this.items = [];
  }

  // Add quantity of an item to 1 in the cart. Clicking again adds 1 more.
  async addItem(userid = this.userId, itemID, newQuantity = 1) {
    const product = await Catalog.findOne({ code: itemID });
    if (!product) return null;
    return Cart.findOneAndUpdate(
      { userid: userid, code: itemID },
      {
        $inc: { quantity: newQuantity },
        // start of update object
        $setOnInsert: {
          name: product.name,
          price: currentPrice({ code: product.code, price: product.price }), // sale price if it's on sale
          image: product.image,
        },
      }, // end of $setOnInsert object
      { upsert: true, returnDocument: "after" },
    );
  }
  // Find an item in the cart by user ID and item ID.
  async findItem(userid = this.userId, itemID) {
    return Cart.findOne({ userid: userid, code: itemID });
  }
  // Remove an item from the cart by user ID and item ID.
  async delItem(userid = this.userId, itemID) {
    return Cart.deleteOne({ userid: userid, code: itemID });
  }
  // Update the quantity of an item in the cart by user ID and item ID.
  async setItemQty(userid = this.userId, itemID, newQuantity) {
    // If the new quantity is less than or equal to 0, remove the item from the cart.
    if (newQuantity <= 0) return this.delItem(userid, itemID);
    return Cart.findOneAndUpdate(
      { userid: userid, code: itemID },
      { $set: { quantity: newQuantity } },
      { returnDocument: "after" },
    );
  }

  // Get the current items in the cart for a specific user.
  async getCart(userid = this.userId) {
    this.items = await Cart.find({ userid: userid }).sort({ name: 1 });

    return this.items;
  }

  // Calculate the total price of all items in the cart.
  getTotal() {
    return this.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
  }
  // empty the cart of items. Returns how many items were deleted (0 = the cart was already empty).
  async emptyCart() {
    const { deletedCount } = await Cart.deleteMany({ userid: this.userId });
    this.items = [];
    return deletedCount;
  }

  // Print the contents of the cart to the console.

  printCart() {
    this.items.forEach((item) => {
      console.log(
        `${item.name} x${item.quantity} =  $${(item.price * item.quantity).toFixed(2)}`,
      );
    });
  }
}
