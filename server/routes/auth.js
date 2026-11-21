import { Router } from "express";
import * as auth from "../controllers/authController.js";

// Login, register and logout. NO requireLogin here, or nobody could log in.

const router = Router();

// GET /login: show the login page.
router.get("/login", auth.showLogin);

// POST /login: handle the login form submission.
router.post("/login", auth.login);

// GET /register: show the register page.
router.get("/register", auth.showRegister);

// POST /register: handle the register form submission.
router.post("/register", auth.register);

// GET /logout: handle the logout action.
router.get("/logout", auth.logout);

export default router;
