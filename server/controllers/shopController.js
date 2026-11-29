import Catalog from "../models/Catalog.js";
import { withSale } from "../config/sale.js";

// GET /: the landing page just sends you to the products.
export async function home(req, res) {
  res.redirect("/products");
}

// GET /products: every product from the catalog collection.
export async function products(req, res) {
  // withSale() adds salePrice and percentOff to the products that are on sale.
  const products = (await Catalog.find().sort({ name: 1 }).lean()).map((p) => withSale(p));
  res.render("products", {
    title: "Products",
    products,
  });
}

/* 
- `.lean()` returns plain objects instead of full Mongoose documents. Faster, and
  fine for pages that only display data.
- Products use the `Catalog` model directly. That's allowed: the PDF only requires
  the classes for the `login` and `cart` collections.
- `req.params.code` is the `5` in `/solopage/5` */

// GET /solopage/:code: one product, e.g. /solopage/5
export async function solopage(req, res) {
  const product = await Catalog.findOne({ code: req.params.code }).lean();
  if (!product) {
    return res.status(404).render("notfound", { title: "Not found" });
  }
  res.render("solopage", { title: product.name, product: withSale(product) });
}
// GET /about
export async function about(req, res) {
  res.render("about", { title: "About us" });
}

// GET /contact
export function contact(req, res) {
  res.render("contact", { title: "Contact" });
}
