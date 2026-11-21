import { Router } from "express";
import requireLogin from "../middleware/requireLogin.js";
import * as cart from "../controllers/cartController.js";

// Cart pages and actions. Every one needs a login.
// Anything that changes the cart is a POST (sent by a form button).

const router = Router();

// GET /cart: show the cart page.
router.get("/cart", requireLogin, cart.view);

// POST /cart/add/:code: add a product to the cart.
router.post("/cart/add/:code", requireLogin, cart.add);

// POST /cart/update/:code: update a product in the cart.
router.post("/cart/update/:code", requireLogin, cart.update);

// POST /cart/delete/:code: delete a product from the cart.
router.post("/cart/delete/:code", requireLogin, cart.remove);

// GET /thankyou: show the thank you page after checkout.
router.get("/thankyou", requireLogin, cart.thankYou);

export default router;
