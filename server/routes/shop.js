import { Router } from "express";
import requireLogin from "../middleware/requireLogin.js";
import * as shop from "../controllers/shopController.js";

const router = Router();

// GET /: show the shop home page.
router.get("/", requireLogin, shop.home);

// GET /products: show the list of products in the shop.
router.get("/products", requireLogin, shop.products);

// GET /solopage/:code: show the solo page for a specific product code.
router.get("/solopage/:code", requireLogin, shop.solopage);

// GET /about: show the about page.
router.get("/about", requireLogin, shop.about);

// GET /contact: show the contact page.
router.get("/contact", requireLogin, shop.contact);

export default router;
