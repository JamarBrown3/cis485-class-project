import express from "express";
import expressLayouts from "express-ejs-layouts";
import { fileURLToPath } from "node:url";
import sessionsMiddleware from "./config/session.js";
import authRoutes from "./routes/auth.js";
import shopRoutes from "./routes/shop.js";
import cartRoutes from "./routes/cart.js";
import ShoppingCart from "./classes/ShoppingCart.js";
import requireLogin from "./middleware/requireLogin.js";
import { SALE_ENDS, saleIsOn } from "./config/sale.js";

const app = express();

// Find the client folders relative to THIS file, so the app works
// no matter which folder you run `node` from.
const viewsPath = fileURLToPath(new URL("../client/views/", import.meta.url));
const publicPath = fileURLToPath(new URL("../client/public/", import.meta.url));

app.set("view engine", "ejs");
app.set("views", viewsPath);

// One shared layout (client/views/layout.ejs). Each page only holds
// its own content; the layout supplies <html>, <head>, nav and footer.

app.use(expressLayouts);
app.set("layout", "layout");

// Browser files only: CSS, browser JS, images.
app.use(express.static(publicPath));

// Read normal HTML form posts into req.body.
app.use(express.urlencoded({ extended: true }));

// Login sessions (config/session.js)
app.use(sessionsMiddleware);

// Give every page the logged-in userid (null when logged out),
// so the layout can show the right links.
app.use(async (req, res, next) => {
  res.locals.userid = req.session.userid || null;
  // Same value under its own name for the header. (The login and register pages
  // pass their own `userid` to refill the form box, which would hide this one.)
  res.locals.loggedInUser = req.session.userid || null;
  // Holiday sale (config/sale.js): the countdown reads the end date from here.
  res.locals.saleEnds = SALE_ENDS.toISOString();
  res.locals.saleIsOn = saleIsOn();
  // Total items in this user's cart, for the badge in the nav.
  res.locals.cartCount = req.session.userid
    ? (await new ShoppingCart(req.session.userid).getCart()).reduce((n, item) => n + item.quantity, 0)
    : 0;
  next();
});

// Routes. auth first: login and register must stay open.
app.use(authRoutes);
app.use(shopRoutes);
app.use(cartRoutes);

// Any other URL: "not found" page, for logged-in users only.
// Logged out, requireLogin sends them to /login instead, so only the
// login and register pages can be seen before logging in (PDF section 05).
app.use(requireLogin, (req, res) => {
  res.status(404).render("notfound", { title: "Not found" });
});

export default app;
