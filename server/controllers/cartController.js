import ShoppingCart from "../classes/ShoppingCart.js";

// Every function makes a NEW cart for the logged-in user. Never share one
// cart object between requests, or users' items would mix together.

// GET /cart: show this user's cart with subtotals and the grand total.
export async function view(req, res) {
  const userid = req.session.userid;
  const cart = new ShoppingCart(userid);
  const items = await cart.getCart(userid); // must run before getTotal() or errors
  res.render("cart", { title: "Your Cart", items, total: cart.getTotal() });
}

// POST /cart/add/:code: add 1 of this product (or 1 more if it's already there).
//
// The Add to Cart buttons (js/addToCart.js) send this in the background and
// get JSON back, so the page doesn't reload or jump to the top.
// Without JavaScript the form is sent normally, and the user is sent back to
// the page they were on (`back`), at the same product.
export async function add(req, res) {
  const userid = req.session.userid;
  const cart = new ShoppingCart(userid);
  await cart.addItem(userid, req.params.code); // price comes from the catalog, not the form

  if (req.get("Accept")?.includes("application/json")) {
    const items = await cart.getCart(userid);
    const cartCount = items.reduce((n, item) => n + item.quantity, 0);
    return res.json({ ok: true, cartCount });
  }

  // Only allow our own pages as `back`, never another website.
  const back = req.body?.back || "";
  const safeBack = /^\/(products(#product-\d+)?|solopage\/\d+)$/.test(back) ? back : "/products";
  res.redirect(safeBack);
}

// POST /cart/update/:code: set a new quantity from the cart page.
export async function update(req, res) {
  const userid = req.session.userid;
  const quantity = req.body.quantity || "";

  // only whole number 0-99. Anything else is ignored
  if (!/^\d{1,2}$/.test(quantity)) {
    return res.redirect("/cart");
  }
  const cart = new ShoppingCart(userid);
  await cart.setItemQty(userid, req.params.code, Number(quantity)); // 0 removes the item
  res.redirect("/cart");
}

// POST /cart/delete/:code: remove one product from the cart.
export async function remove(req, res) {
  const userid = req.session.userid;
  const cart = new ShoppingCart(userid);
  await cart.delItem(userid, req.params.code);
  res.redirect("/cart");
}

// GET /thankyou: "place the order" by emptying this user's cart.
export async function thankYou(req, res) {
  const cart = new ShoppingCart(req.session.userid);
  const deleted = await cart.emptyCart();
  // Empty cart: nothing to check out, so send them back to the cart page.
  if (deleted === 0) return res.redirect("/cart");
  res.locals.cartCount = 0; // the header was counted before the cart was emptied
  res.render("thankyou", { title: "Thank You" });
}

/* 
- Every function passes `req.session.userid` **first**, matching the PDF's method order.
- `/^\d{1,2}$/` means "one or two digits and nothing else", so only 0–99 gets through.
- `Number(quantity)` turns the text `"5"` into the number `5`.
- `getCart()` must run before `getTotal()`, because `getTotal()` adds up `cart.items`,
  which `getCart()` fills in.

*/
