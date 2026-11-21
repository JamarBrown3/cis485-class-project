# CIS485 Plan 2 of 2: Final Plan and Build Record

> **What this file is:** the plan the project was actually built from, plus a record
> of what was made, how it was tested and how it works. Use it as the reference for
> the finished project and for the next steps.
>
> **Status (17 November 2026): ✅ PASSED** according to the original assignment PDF
> (`CIS485-ProjectV2.pdf`).
>
> **Earlier version:** [`CIS485-1-original-plan.md`](CIS485-1-original-plan.md) is
> the first plan, written before any code. It is kept only as history.
>
> **The real code is always the final word.** The code blocks in section 7 are the
> versions that were first tested. A few files changed after that (see section 1).

An online computer-parts store built with **Node.js, Express, EJS and MongoDB
(Mongoose)**, with login, registration, sessions and a shopping cart saved in the
database. It's an upgrade of my old HTML/CSS/JS store, which kept the cart in
localStorage.

_Jamar (Jah) Brown. Rewritten 30 October 2026; updated 17 November 2026 after the project passed._

**Project folder:** `CIS_485/class_project/` (with `client/` and `server/` inside).
**Run every npm command from `server/`.**

---

## Contents

1. [Progress](#1-progress)
2. [What the assignment requires](#2-what-the-assignment-requires)
3. [Rules for this project](#3-rules-for-this-project)
4. [How the pieces fit together](#4-how-the-pieces-fit-together)
5. [Folder layout](#5-folder-layout)
6. [Done: setup, database, models, catalog, classes](#6-done-setup-database-models-catalog-classes)
7. [Done: the backend (reference code)](#7-done-the-backend-reference-code)
8. [Done: the frontend (client views)](#8-done-the-frontend-client-views)
9. [Tests](#9-tests)
10. [Before submitting](#10-before-submitting)
11. [JavaScript notes for a Java programmer](#11-javascript-notes-for-a-java-programmer)
12. [Prompt for a new chat](#12-prompt-for-a-new-chat)

---

## 1. Progress

**Status (17 November 2026): ✅ the project passed according to the original PDF.**
It works end to end: backend, database, all pages, the extra features and the
Postman tests.

### Done ✅

| Piece                                           | Where                                                                            | Checked how                                             |
| ----------------------------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------- |
| Database (first Atlas, now local MongoDB)       | database `class_project` on `mongodb://127.0.0.1:27017`                          | `npm run check-db` passed on both                       |
| Project setup                                   | `server/app.js`, `server.js`, `config/database.js`                               | starts with no errors                                   |
| The 3 models                                    | `server/models/Login.js`, `Catalog.js`, `Cart.js`                                | fields and collection names checked against the PDF     |
| Product data (48 items)                         | `server/data/catalog.json`                                                       | all 48 valid, every image file exists                   |
| Seed script                                     | `server/scripts/seed.js`                                                         | run twice → still 48 products                           |
| `Login` class                                   | `server/classes/Login.js`                                                        | all methods passed                                      |
| `ShoppingCart` class                            | `server/classes/ShoppingCart.js`                                                 | 23 of 23 checks passed                                  |
| Session config + `SESSION_SECRET`               | `server/config/session.js`, `.env`                                               | login cookie set; removed on logout                     |
| `requireLogin` middleware                       | `server/middleware/requireLogin.js`                                              | every protected page sends logged-out users to `/login` |
| 3 controllers                                   | `server/controllers/authController.js`, `shopController.js`, `cartController.js` | 46 of 46 backend checks                                 |
| 3 routes                                        | `server/routes/auth.js`, `shop.js`, `cart.js`                                    | 46 of 46 backend checks                                 |
| 404 page                                        | end of `server/app.js` + `client/views/notfound.ejs`                             | unknown URLs and `/solopage/9999` → 404 page            |
| Layout, header, footer, product card            | `client/views/layout.ejs`, `partials/`                                           | every page renders                                      |
| Login, register, products, about, contact       | `client/views/`                                                                  | rendered and clicked through                            |
| Cart, solopage, thank-you                       | `client/views/` (made with ChatGPT)                                              | rendered; cart add/update/delete/checkout work          |
| Search bar + category filter                    | `products.ejs`, `public/js/products.js` (from Dark Souls + Xenoblade)            | search, filter and both together tested                 |
| Weekly sale countdown                           | `products.ejs`, `public/js/countdown.js` (from Xenoblade)                        | ticks every second, no errors                           |
| Footer stays at the bottom                      | `styles.css` (`#main` flex column, `#footer` `margin-top: auto`)                 | checked on all 8 pages                                  |
| Cart badge reads through `ShoppingCart`         | `server/app.js` (rubric fix)                                                     | badge 3 → thank-you 0 → products 0                      |
| Postman tests                                   | the 16 requests in section 9.2                                                   | all passed                                              |
| Old `index.ejs` removed                         | `client/views/`                                                                  | deleted; no route used it                               |
| `README.md`                                     | project root                                                                     | written                                                 |

### Changed after passing (17 November 2026) ✅

These were made so the professor can run the project on any computer.

| Change                                                                       | Where                                         |
| ---------------------------------------------------------------------------- | --------------------------------------------- |
| Switched from MongoDB Atlas to the MongoDB running on the computer           | `server/.env` (old one saved as `.env.atlas`) |
| `.env` is now optional: the database address, database name and port have defaults | `server/config/database.js`, `server.js`      |
| With no `SESSION_SECRET`, one is made once and saved, so logins survive restarts | `server/config/session.js` → `server/.session-secret` (git-ignored) |
| README: note for the professor about the client/server layout (from my Web Development Notes), and "Do I need a `.env` file?" | `README.md`                                   |
| `.env.example` filled in with the local values                               | `server/.env.example`                         |

### Next

| Step | What                                                                                                   |
| ---- | ------------------------------------------------------------------------------------------------------ |
| 1    | **Part 7: checkout page** (class on Thursday). Add a checkout page between the cart and the thank-you page, and make placing the order a `POST` instead of the `GET /thankyou` link. |
| 2    | Delete the old Atlas database (other Google account) **only after the grade is final**.                |

---

## 2. What the assignment requires

From the PDF (`CIS485-ProjectV2.pdf`).

### Pages (all `.ejs`)

| Page           | Must do                                                                                                                                           |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `login.ejs`    | Log in. Link to register. On success, go to products (or index).                                                                                  |
| `register.ejs` | Sign up with userid and password (plus first/last from the schema). **Refuse duplicate userids.** Link to login. Saves to the `login` collection. |
| `index.ejs`    | Optional landing page after login.                                                                                                                |
| `products.ejs` | Built from the `catalog` collection. Each item links to its solopage and has an **Add to Cart** button. Link to the cart.                         |
| `solopage.ejs` | One item, built from the `catalog` collection. At least 5 items must have one.                                                                    |
| `about.ejs`    | **Full names of every group member** (just me).                                                                                                   |
| `contact.ejs`  | An email contact form. It doesn't have to send anything.                                                                                          |
| `cart.ejs`     | Image, name, price, changeable quantity, delete, **subtotal per item**, **grand total**, and a **Place Order** link to `/thankyou`.               |
| `thankyou.ejs` | "Thank you for your order", a **Continue Shopping** link to `/products`, and **delete all of this user's cart items**.                            |

### Behavior

- **Add to Cart:** the first click adds the item with quantity 1; each click after adds 1 more.
- **Session validation:** every page except login and register requires being logged in.
- **Logout** ends the session and goes back to login.
- **`ShoppingCart` class** handles ALL cart reads and changes (all 8 methods).
- **`Login` class** handles ALL `login` collection reads and changes (all 4 methods).
- **`catalog` is loaded from `catalog.json`:** at least 4 items, each description at least 5 words.
- Submit **one zip** that **includes `catalog.json`**.

### Penalties

- **−20 points** for using the PDF's sample items (Sony, LG, Toshiba or Dante TVs). Mine are computer parts, so I'm safe.
- Change **all** images, prices, names and descriptions from the template.
- Must use a template from the provided zip (**Red Leaves**).

---

## 3. Rules for this project

This is a class project, not REV. Keep security simple.

**Use exactly these:**

1. **Argon2** to hash passwords (already in the `Login` class).
2. **Sessions** with `express-session` + `connect-mongo`:
   - `req.session.regenerate()` on login
   - `req.session.destroy()` on logout
   - cookie set to `httpOnly: true`, `sameSite: "lax"`
3. **`requireLogin` middleware** on every page except `/login` and `/register`.
4. **Secrets in `server/.env`** (never in the zip).
5. **Habits:**
   - cart changes use POST forms, not links
   - quantities must be whole numbers 0–99
   - prices come from the catalog, never from the form
   - cart queries always use the logged-in user's `userid` from the session
   - EJS shows user text with `<%= %>` (escaped), never `<%- %>`

**Don't add:** CSRF tokens, 2FA, rate limiters, helmet, or any other REV-level security.

**React:** not used. The PDF only asks for EJS.

---

## 4. How the pieces fit together

Every click in the browser goes through the same chain. Each file has one job.

```
Browser  →  route  →  requireLogin  →  controller  →  class  →  model  →  MongoDB
                                            ↓
                                   res.render(page) or res.redirect(url)
```

| Layer          | Folder          | Job                                                 | Example                                              |
| -------------- | --------------- | --------------------------------------------------- | ---------------------------------------------------- |
| **Route**      | `routes/`       | Matches a URL + method to a controller function     | `POST /cart/add/:code` → `cartController.add`        |
| **Middleware** | `middleware/`   | Runs before the controller; can block the request   | `requireLogin` sends logged-out users to `/login`    |
| **Controller** | `controllers/`  | Reads the form/URL, calls the class, picks the page | creates a `ShoppingCart`, calls `addItem`, redirects |
| **Class**      | `classes/`      | The PDF's required logic                            | `ShoppingCart.addItem()`                             |
| **Model**      | `models/`       | Mongoose's link to one collection                   | `Cart.findOneAndUpdate(...)`                         |
| **View**       | `client/views/` | The HTML page, filled in with data                  | `cart.ejs`                                           |

**Example: clicking Add to Cart on item 5**

1. The form in `products.ejs` sends `POST /cart/add/5`.
2. `routes/cart.js` matches it and runs `requireLogin`, then `cartController.add`.
3. `requireLogin` checks `req.session.userid`. Not logged in → redirect to `/login`.
4. `cartController.add` makes `new ShoppingCart(req.session.userid)` and calls `addItem(userid, "5")`.
5. `addItem` looks up item 5's real price in `catalog`, then adds 1 to that user's cart row (or creates it).
6. The controller redirects back to `/products`.

**Java comparison:** route = servlet mapping, controller = the servlet's `doGet`/`doPost`,
class = service class, model = DAO.

**Pages don't repeat the HTML shell.** `client/views/layout.ejs` holds `<html>`,
`<head>` and `<body>`, and every page is placed inside its `<%- body %>`. A page file
only contains its own content (that's the bug from the Layout exercise).

---

## 5. Folder layout

```
class_project/
├─ .gitignore                 ✅ ignores node_modules, .env, .DS_Store, logs
├─ README.md                  ✅ how to run it + note for the professor
├─ classproject_instructions/ ✅ Plan 1 (original) and Plan 2 (this file)
├─ client/                    ✅ DONE
│  ├─ views/
│  │  ├─ layout.ejs           ✅ page frame with header and footer
│  │  ├─ partials/            ✅ header.ejs, footer.ejs, productCard.ejs
│  │  └─ ✅ login, register, products, solopage, about, contact, cart, thankyou, notfound (.ejs)
│  └─ public/
│     ├─ css/                 ✅ styles.css, nivo-slider.css
│     ├─ js/                  ✅ nav.js, products.js, countdown.js, contact.js
│     ├─ lib/                 ✅ jquery + nivo slider from Red Leaves
│     └─ images/              ✅ product photos, banners, about, template images
└─ server/                    ✅ DONE
   ├─ package.json            ✅
   ├─ .env                    ✅ private, optional (MONGODB_URI, MONGODB_DB_NAME, PORT, SESSION_SECRET)
   ├─ .env.example            ✅ the local values, SESSION_SECRET blank
   ├─ app.js                  ✅ sessions, routes, 404 page
   ├─ server.js               ✅ connects to MongoDB, then starts the site
   ├─ config/                 ✅ database.js, session.js
   ├─ models/                 ✅ Login.js, Catalog.js, Cart.js
   ├─ classes/                ✅ Login.js, ShoppingCart.js
   ├─ middleware/             ✅ requireLogin.js
   ├─ controllers/            ✅ authController.js, shopController.js, cartController.js
   ├─ routes/                 ✅ auth.js, shop.js, cart.js
   ├─ data/catalog.json       ✅ REQUIRED in the zip
   └─ scripts/                ✅ seed.js, check-db.js
```

---

## 6. Done: setup, database, models, catalog, classes

Reference only. Everything here works.

### Commands (from `server/`)

| Command            | What it does                                                |
| ------------------ | ----------------------------------------------------------- |
| `npm install`      | installs packages (first time or on a new computer)         |
| `npm run check-db` | tests the database connection (write, read, delete one record) |
| `npm run seed`     | loads `data/catalog.json` into `catalog`; safe to run again |
| `npm run dev`      | starts the site and restarts when files change              |
| `npm start`        | starts the site normally                                    |

### `server/.env` keys

All optional since 17 November. Without `.env`, the default in the last column is used.

| Key               | My value                                                | Default without `.env`                         |
| ----------------- | ------------------------------------------------------- | ---------------------------------------------- |
| `MONGODB_URI`     | `mongodb://127.0.0.1:27017` (was the Atlas string)      | `mongodb://127.0.0.1:27017`                    |
| `MONGODB_DB_NAME` | `class_project`                                         | `class_project`                                |
| `PORT`            | `3002` (REV also uses 3002; change to 3003 to run both) | `3003`                                         |
| `SESSION_SECRET`  | ✅ set                                                  | made once, saved in `server/.session-secret`   |

### Packages

| Package             | Job                              |
| ------------------- | -------------------------------- |
| express             | routes, forms, responses         |
| ejs                 | builds HTML pages from data      |
| express-ejs-layouts | wraps every page in `layout.ejs` |
| mongoose            | schemas and database queries     |
| dotenv              | loads `.env`                     |
| express-session     | login sessions                   |
| connect-mongo       | saves sessions in MongoDB        |
| argon2              | password hashing                 |

### The 3 models

Field names match the PDF exactly. Collection names are set by hand so Mongoose
doesn't pluralize them.

| Model file   | Collection | Fields                                          | Unique rule                   |
| ------------ | ---------- | ----------------------------------------------- | ----------------------------- |
| `Login.js`   | `login`    | first, last, userid, password                   | one user per `userid`         |
| `Catalog.js` | `catalog`  | code, name, description, price, quantity, image | one product per `code`        |
| `Cart.js`    | `cart`     | userid, code, name, price, quantity, image      | one row per `userid` + `code` |

Mongoose drops any field that isn't in the schema, so there's no `category` field.

### `catalog.json`

- 48 products generated from my old store's `js/products1.js` to `products4.js` (12 each).
- Field mapping: `id` → `code` (as text), `product_name` → `name`, `desc` → `description`,
  `old_price` → `price`, `img` → `image`, and `quantity` set to 10.
- `old_price` is used as the price because that's the price the old store actually charged.
- The seed uses `connectDatabase()`, so the products land in `class_project`, not a database called `test`.

### The 2 classes

**`Login`** (`classes/Login.js`)

| Method                                   | Does                                                            | Returns                         |
| ---------------------------------------- | --------------------------------------------------------------- | ------------------------------- |
| `constructor()`                          | stores the `Login` model                                        | —                               |
| `addUser(userid, password, first, last)` | refuses a taken userid; otherwise hashes the password and saves | `true` saved, `false` taken     |
| `getUser(userid)`                        | finds the user                                                  | the user record or `null`       |
| `findUser(userid)`                       | checks if the userid exists                                     | `true` / `false`                |
| `checkPassword(userid, password)`        | extra helper for the login route                                | `true` if correct, else `false` |

**`ShoppingCart`** (`classes/ShoppingCart.js`). Create one per request:
`new ShoppingCart(req.session.userid)`.

| Method                           | Does                                                                            | Returns                                                  |
| -------------------------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------- |
| `addItem(userid, code, qty = 1)` | adds `qty`; first add creates the row with name, price and image from `catalog` | the cart row, or `null` if the code isn't in the catalog |
| `findItem(userid, code)`         | finds one cart row                                                              | the row or `null`                                        |
| `delItem(userid, code)`          | deletes one cart row                                                            | `{ deletedCount }`                                       |
| `setItemQty(userid, code, qty)`  | sets the quantity; `0` or less deletes the row                                  | the updated row                                          |
| `getCart(userid)`                | loads the user's rows into `this.items` (sorted by name)                        | array of rows                                            |
| `getTotal()`                     | adds up `price × quantity` of `this.items` (**call `getCart` first**)           | a number                                                 |
| `emptyCart()`                    | deletes all of this user's rows                                                 | —                                                        |
| `printCart()`                    | prints each row to the terminal                                                 | —                                                        |

---

## 7. Done: the backend (reference code)

✅ **All of this is built and tested in my project.** The code below is the version
that was tested; keep it as a reference. **My real files are the source of truth.**
They match this code except for small, working differences:

- the thank-you controller function is named `thankYou` (and `routes/cart.js` uses `cart.thankYou`)
- `app.js` imports the session config as `sessionsMiddleware`
- `app.js` uses `express.urlencoded({ extended: true })`
- extra comments

### What was made in this section

| Step | File                                                         | New or edit                   |
| ---- | ------------------------------------------------------------ | ----------------------------- |
| 7.1  | `server/.env` → add `SESSION_SECRET`                         | edit                          |
| 7.2  | `server/config/session.js`                                   | new                           |
| 7.3  | `server/middleware/requireLogin.js`                          | new                           |
| 7.4  | `server/controllers/authController.js`                       | new                           |
| 7.5  | `server/controllers/shopController.js`                       | new                           |
| 7.6  | `server/controllers/cartController.js`                       | new                           |
| 7.7  | `server/routes/auth.js`, `shop.js`, `cart.js`                | new (3 files)                 |
| 7.8  | `server/app.js`                                              | edit (replace the whole file) |
| 7.9  | `client/views/layout.ejs` + 9 page files; delete `index.ejs` | edit + new                    |
| 7.10 | Run and test                                                 | —                             |

Order matters: routes import controllers, controllers import classes, and `app.js`
imports the routes and the session config. If you start the server halfway through,
it will crash with "Cannot find module" until every file it imports exists.

---

### 7.1 Add a session secret to `server/.env`

The secret signs the login cookie so nobody can fake one. Generate it:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Add this line to `server/.env`, using the output in place of the dots:

```dotenv
SESSION_SECRET=...
```

Also add `SESSION_SECRET=` (empty) to `.env.example` if it's not there.

---

### 7.2 `server/config/session.js` (new)

```js
import session from "express-session";
import MongoStore from "connect-mongo";

// Login sessions. Each logged-in browser gets a cookie with a session id;
// the session itself (which userid is logged in) is saved in MongoDB in a
// "sessions" collection, so logins survive a server restart.
export default session({
  secret: process.env.SESSION_SECRET, // signs the cookie so it can't be faked
  resave: false, // don't re-save a session that didn't change
  saveUninitialized: false, // don't create a session until someone logs in
  store: MongoStore.create({
    mongoUrl: process.env.MONGODB_URI,
    dbName: process.env.MONGODB_DB_NAME, // my URI has no database name, so set it here
  }),
  cookie: {
    httpOnly: true, // browser JavaScript can't read the cookie
    sameSite: "lax", // cookie isn't sent on most requests from other sites
    maxAge: 1000 * 60 * 60 * 2, // logged out after 2 hours
  },
});
```

> **Changed 17 November:** the real `session.js` now reads the database address
> from `config/database.js` (so it shares the defaults), and makes and saves a
> secret in `server/.session-secret` when `.env` has none.

**What it does:** when someone logs in, the browser gets a cookie holding a session
id. The session itself (which `userid` is logged in) is saved in a new `sessions`
collection in my database. `connect-mongo` creates that collection automatically.

---

### 7.3 `server/middleware/requireLogin.js` (new)

```js
// Runs before every protected page. Logged in → continue. Not → go to /login.
export default function requireLogin(req, res, next) {
  // Tell the browser not to keep a copy of protected pages, so pressing
  // Back after logging out can't show them again (test 11).
  res.set("Cache-Control", "no-store");

  if (req.session.userid) return next();
  res.redirect("/login");
}
```

**What it does:** runs before every protected page. `next()` means "continue to the
controller". The `Cache-Control` line stops the browser from showing a saved copy
of a protected page when someone presses Back after logging out.

---

### 7.4 `server/controllers/authController.js` (new)

```js
import Login from "../classes/Login.js";

// GET /login: show the login form.
export function showLogin(req, res) {
  if (req.session.userid) return res.redirect("/products"); // already logged in
  const message = req.query.registered ? "Account created. Please log in." : "";
  res.render("login", { title: "Login", error: "", message, userid: "" });
}

// POST /login: check the userid and password.
export async function login(req, res, next) {
  const userid = (req.body.userid || "").trim();
  const password = req.body.password || "";

  const correct =
    userid && password && (await new Login().checkPassword(userid, password));
  if (!correct) {
    return res.status(401).render("login", {
      title: "Login",
      error: "Wrong userid or password.",
      message: "",
      userid, // keep what they typed in the box
    });
  }

  // Start a brand-new session for this user, then save who they are.
  req.session.regenerate((err) => {
    if (err) return next(err);
    req.session.userid = userid;
    req.session.save((err2) => (err2 ? next(err2) : res.redirect("/products")));
  });
}

// GET /register: show the sign-up form.
export function showRegister(req, res) {
  res.render("register", {
    title: "Register",
    error: "",
    first: "",
    last: "",
    userid: "",
  });
}

// POST /register: create the account.
export async function register(req, res) {
  const first = (req.body.first || "").trim();
  const last = (req.body.last || "").trim();
  const userid = (req.body.userid || "").trim();
  const password = req.body.password || "";
  const password2 = req.body.password2 || "";

  // Sends the form back with an error and what they already typed.
  const showError = (status, error) =>
    res
      .status(status)
      .render("register", { title: "Register", error, first, last, userid });

  if (!first || !last || !userid || !password)
    return showError(400, "Fill in every field.");
  if (password !== password2)
    return showError(400, "The passwords don't match.");

  const added = await new Login().addUser(userid, password, first, last);
  if (!added) return showError(409, "That userid is already taken.");

  res.redirect("/login?registered=1");
}

// GET /logout: end the session and go back to login.
export function logout(req, res, next) {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie("connect.sid");
    res.redirect("/login");
  });
}
```

| Function       | Route            | What happens                                                                                                           |
| -------------- | ---------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `showLogin`    | GET `/login`     | Shows the form. Already logged in → straight to products. After registering, shows "Account created".                  |
| `login`        | POST `/login`    | Uses `Login.checkPassword`. Wrong → form again with an error. Right → new session with `userid` → `/products`.         |
| `showRegister` | GET `/register`  | Shows the sign-up form.                                                                                                |
| `register`     | POST `/register` | Checks every field is filled and both passwords match, then `Login.addUser`. Taken userid → error. Success → `/login`. |
| `logout`       | GET `/logout`    | Deletes the session and its cookie → `/login`.                                                                         |

- `(req.body.userid || "").trim()` means "the userid from the form, or an empty
  string if it's missing, with spaces removed from the ends".
- `res.status(401)` / `400` / `409` set the HTTP error code while still showing the page.
- `login` and `logout` take a third parameter, `next`, to hand errors to Express.

---

### 7.5 `server/controllers/shopController.js` (new)

```js
import Catalog from "../models/Catalog.js";

// GET /: the landing page just sends you to the products.
export function home(req, res) {
  res.redirect("/products");
}

// GET /products: every product from the catalog collection.
export async function products(req, res) {
  const products = await Catalog.find().sort({ name: 1 }).lean();
  res.render("products", { title: "Products", products });
}

// GET /solopage/:code: one product, e.g. /solopage/5
export async function solopage(req, res) {
  const product = await Catalog.findOne({ code: req.params.code }).lean();
  if (!product)
    return res.status(404).render("notfound", { title: "Not found" });
  res.render("solopage", { title: product.name, product });
}

// GET /about
export function about(req, res) {
  res.render("about", { title: "About Us" });
}

// GET /contact
export function contact(req, res) {
  res.render("contact", { title: "Contact" });
}
```

- `.lean()` returns plain objects instead of full Mongoose documents. Faster, and
  fine for pages that only display data.
- Products use the `Catalog` model directly. That's allowed: the PDF only requires
  the classes for the `login` and `cart` collections.
- `req.params.code` is the `5` in `/solopage/5`.

---

### 7.6 `server/controllers/cartController.js` (new)

```js
import ShoppingCart from "../classes/ShoppingCart.js";

// Every function makes a NEW cart for the logged-in user. Never share one
// cart object between requests, or users' items would mix together.

// GET /cart: show this user's cart with subtotals and the grand total.
export async function view(req, res) {
  const userid = req.session.userid;
  const cart = new ShoppingCart(userid);
  const items = await cart.getCart(userid); // must run before getTotal()
  res.render("cart", { title: "Your Cart", items, total: cart.getTotal() });
}

// POST /cart/add/:code: add 1 of this product (or 1 more if it's already there).
export async function add(req, res) {
  const userid = req.session.userid;
  const cart = new ShoppingCart(userid);
  await cart.addItem(userid, req.params.code); // price comes from the catalog, not the form
  res.redirect("/products");
}

// POST /cart/update/:code: set a new quantity from the cart page.
export async function update(req, res) {
  const userid = req.session.userid;
  const quantity = req.body.quantity || "";

  // Only whole numbers 0–99. Anything else is ignored.
  if (!/^\d{1,2}$/.test(quantity)) return res.redirect("/cart");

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
export async function thankyou(req, res) {
  const cart = new ShoppingCart(req.session.userid);
  await cart.emptyCart();
  res.render("thankyou", { title: "Thank You" });
}
```

- Every function passes `req.session.userid` **first**, matching the PDF's method order.
- `/^\d{1,2}$/` means "one or two digits and nothing else", so only 0–99 gets through.
- `Number(quantity)` turns the text `"5"` into the number `5`.
- `getCart()` must run before `getTotal()`, because `getTotal()` adds up `cart.items`,
  which `getCart()` fills in.

---

### 7.7 Routes (3 new files)

A routes file connects a URL + method to a controller function. `requireLogin` is
listed before the controller on every protected route, so it runs first.

**`server/routes/auth.js`**

```js
import { Router } from "express";
import * as auth from "../controllers/authController.js";

// Login, register and logout. NO requireLogin here, or nobody could log in.
const router = Router();

router.get("/login", auth.showLogin);
router.post("/login", auth.login);
router.get("/register", auth.showRegister);
router.post("/register", auth.register);
router.get("/logout", auth.logout);

export default router;
```

**`server/routes/shop.js`**

```js
import { Router } from "express";
import requireLogin from "../middleware/requireLogin.js";
import * as shop from "../controllers/shopController.js";

// Store pages. Every one needs a login (requireLogin runs first).
const router = Router();

router.get("/", requireLogin, shop.home);
router.get("/products", requireLogin, shop.products);
router.get("/solopage/:code", requireLogin, shop.solopage);
router.get("/about", requireLogin, shop.about);
router.get("/contact", requireLogin, shop.contact);

export default router;
```

**`server/routes/cart.js`**

```js
import { Router } from "express";
import requireLogin from "../middleware/requireLogin.js";
import * as cart from "../controllers/cartController.js";

// Cart pages and actions. Every one needs a login.
// Anything that changes the cart is a POST (sent by a form button).
const router = Router();

router.get("/cart", requireLogin, cart.view);
router.post("/cart/add/:code", requireLogin, cart.add);
router.post("/cart/update/:code", requireLogin, cart.update);
router.post("/cart/delete/:code", requireLogin, cart.remove);
router.get("/thankyou", requireLogin, cart.thankyou);

export default router;
```

`import * as cart from ...` puts every exported function into one object, so
`cart.view` is the `view` function from `cartController.js`.

**All routes at a glance:**

| Method | Path                 | Login needed | Controller             |
| ------ | -------------------- | ------------ | ---------------------- |
| GET    | `/login`             | no           | `showLogin`            |
| POST   | `/login`             | no           | `login`                |
| GET    | `/register`          | no           | `showRegister`         |
| POST   | `/register`          | no           | `register`             |
| GET    | `/logout`            | no           | `logout`               |
| GET    | `/`                  | yes          | `home` (→ `/products`) |
| GET    | `/products`          | yes          | `products`             |
| GET    | `/solopage/:code`    | yes          | `solopage`             |
| GET    | `/about`             | yes          | `about`                |
| GET    | `/contact`           | yes          | `contact`              |
| GET    | `/cart`              | yes          | `view`                 |
| POST   | `/cart/add/:code`    | yes          | `add`                  |
| POST   | `/cart/update/:code` | yes          | `update`               |
| POST   | `/cart/delete/:code` | yes          | `remove`               |
| GET    | `/thankyou`          | yes          | `thankyou`             |

---

### 7.8 `server/app.js` (replace the whole file)

```js
import express from "express";
import expressLayouts from "express-ejs-layouts";
import { fileURLToPath } from "node:url";
import sessionMiddleware from "./config/session.js";
import authRoutes from "./routes/auth.js";
import shopRoutes from "./routes/shop.js";
import cartRoutes from "./routes/cart.js";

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
app.use(express.urlencoded({ extended: false }));

// Login sessions (config/session.js).
app.use(sessionMiddleware);

// Give every page the logged-in userid (null when logged out),
// so the layout can show the right links.
app.use((req, res, next) => {
  res.locals.userid = req.session.userid || null;
  next();
});

// Routes. auth first: login and register must stay open.
app.use(authRoutes);
app.use(shopRoutes);
app.use(cartRoutes);

// Any other URL: "not found" page.
app.use((req, res) => {
  res.status(404).render("notfound", { title: "Not found" });
});

export default app;
```

**What changed from the current `app.js`:**

1. Four new imports at the top: the session config and the three route files.
2. `app.use(sessionMiddleware)` after the form-reading line. It must come **after**
   `express.urlencoded` and **before** the routes.
3. A small middleware that gives every page `userid`, so the layout can show
   Logout when someone is logged in.
4. The three routes files, `authRoutes` first.
5. A "not found" page for any other URL.
6. **The temporary `app.get("/", ...)` startup route is gone.** `/` is now in
   `shop.js` behind `requireLogin`.

---

### 7.9 Plain pages (minimum versions of the client views)

⬜ **Not created in my project yet.** These are the plain, unstyled versions that
passed the backend test. They're the minimum each page must do. Section 8 builds the
real, styled versions from my old store and Red Leaves; if time runs short, these
plain pages are enough to pass the tests.

**Delete `client/views/index.ejs`.** Nothing uses it anymore.

**`client/views/layout.ejs` (replace the whole file):** adds a simple nav that
changes when you're logged in.

```ejs
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title><%= typeof title !== "undefined" ? title : "Computer Parts Store" %></title>
    <link rel="stylesheet" href="/css/styles.css" />
  </head>
  <body>
    <nav>
      <% if (userid) { %>
        <a href="/products">Products</a> |
        <a href="/cart">Cart</a> |
        <a href="/about">About</a> |
        <a href="/contact">Contact</a> |
        Logged in as <%= userid %> |
        <a href="/logout">Logout</a>
      <% } else { %>
        <a href="/login">Login</a> |
        <a href="/register">Register</a>
      <% } %>
    </nav>
    <hr />
    <%- body %>
  </body>
</html>
```

**`client/views/login.ejs`**

```ejs
<h1>Login</h1>
<% if (message) { %><p><%= message %></p><% } %>
<% if (error) { %><p style="color: red"><%= error %></p><% } %>
<form method="POST" action="/login">
  <p>Userid: <input type="text" name="userid" value="<%= userid %>" required /></p>
  <p>Password: <input type="password" name="password" required /></p>
  <button type="submit">Log in</button>
</form>
<p>No account? <a href="/register">Register</a></p>
```

**`client/views/register.ejs`**

```ejs
<h1>Register</h1>
<% if (error) { %><p style="color: red"><%= error %></p><% } %>
<form method="POST" action="/register">
  <p>First name: <input type="text" name="first" value="<%= first %>" required /></p>
  <p>Last name: <input type="text" name="last" value="<%= last %>" required /></p>
  <p>Userid: <input type="text" name="userid" value="<%= userid %>" required /></p>
  <p>Password: <input type="password" name="password" required /></p>
  <p>Confirm password: <input type="password" name="password2" required /></p>
  <button type="submit">Register</button>
</form>
<p>Already have an account? <a href="/login">Login</a></p>
```

**`client/views/products.ejs`**

```ejs
<h1>Products</h1>
<p><a href="/cart">Go to cart</a></p>
<% products.forEach((p) => { %>
  <div>
    <h3><a href="/solopage/<%= p.code %>"><%= p.name %></a></h3>
    <p>$<%= p.price.toFixed(2) %></p>
    <form method="POST" action="/cart/add/<%= p.code %>">
      <button type="submit">Add to Cart</button>
    </form>
  </div>
<% }) %>
```

**`client/views/solopage.ejs`**

```ejs
<h1><%= product.name %></h1>
<img src="/images/<%= product.image %>" alt="<%= product.name %>" width="300" />
<p><%= product.description %></p>
<p>$<%= product.price.toFixed(2) %></p>
<form method="POST" action="/cart/add/<%= product.code %>">
  <button type="submit">Add to Cart</button>
</form>
<p><a href="/products">Back to products</a> | <a href="/cart">Go to cart</a></p>
```

**`client/views/cart.ejs`**

```ejs
<h1>Your Cart</h1>
<% if (items.length === 0) { %>
  <p>Your cart is empty. <a href="/products">Shop now</a></p>
<% } else { %>
  <table border="1" cellpadding="6">
    <tr><th>Image</th><th>Name</th><th>Price</th><th>Quantity</th><th>Subtotal</th><th></th></tr>
    <% items.forEach((item) => { %>
      <tr>
        <td><img src="/images/<%= item.image %>" alt="<%= item.name %>" width="60" /></td>
        <td><%= item.name %></td>
        <td>$<%= item.price.toFixed(2) %></td>
        <td>
          <form method="POST" action="/cart/update/<%= item.code %>">
            <input type="number" name="quantity" value="<%= item.quantity %>" min="0" max="99" />
            <button type="submit">Update</button>
          </form>
        </td>
        <td>$<%= (item.price * item.quantity).toFixed(2) %></td>
        <td>
          <form method="POST" action="/cart/delete/<%= item.code %>">
            <button type="submit">Remove</button>
          </form>
        </td>
      </tr>
    <% }) %>
  </table>
  <h2>Grand total: $<%= total.toFixed(2) %></h2>
  <p><a href="/thankyou">Place Order</a></p>
<% } %>
```

**`client/views/thankyou.ejs`**

```ejs
<h1>Thank you for your order</h1>
<p><a href="/products">Continue Shopping</a></p>
```

**`client/views/about.ejs`**

```ejs
<h1>About Us</h1>
<p>Jamar Brown</p>
```

**`client/views/contact.ejs`** (the PDF says the form doesn't have to send)

```ejs
<h1>Contact</h1>
<form>
  <p>Name: <input type="text" name="name" /></p>
  <p>Email: <input type="email" name="email" /></p>
  <p>Message: <textarea name="message"></textarea></p>
  <button type="button">Send</button>
</form>
```

**`client/views/notfound.ejs`**

```ejs
<h1>Page not found</h1>
<p><a href="/products">Back to products</a></p>
```

**Form field names, so they match the controllers:**

| Form          | Fields (`name="..."`)                              | Sends to                   |
| ------------- | -------------------------------------------------- | -------------------------- |
| Login         | `userid`, `password`                               | POST `/login`              |
| Register      | `first`, `last`, `userid`, `password`, `password2` | POST `/register`           |
| Add to Cart   | none (the code is in the URL)                      | POST `/cart/add/<code>`    |
| Cart quantity | `quantity`                                         | POST `/cart/update/<code>` |
| Remove        | none                                               | POST `/cart/delete/<code>` |

`<%= %>` prints text safely (escaped). `<%- %>` is only used for `body` in the layout.

Product images won't show until the photos are copied into
`client/public/images/` (section 8). Everything else works without them.

---

### 7.10 Run it and test

From `server/`:

```bash
npm run seed
npm run dev
```

Open the address it prints (`http://localhost:3002` with my `.env`) and go through
tests 1–14 in section 9. Then check the `class_project` database (in `mongosh` or
MongoDB Compass; it was Atlas → Data Explorer before the switch):

| Collection | What you should see                                    |
| ---------- | ------------------------------------------------------ |
| `login`    | your test users, with passwords starting `$argon2id$`  |
| `catalog`  | 48 products                                            |
| `cart`     | one row per user per product while items are in a cart |
| `sessions` | one row per logged-in browser; removed on logout       |

**If something breaks:**

| Error                                                       | Cause                                                                            |
| ----------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `Cannot find module '.../routes/cart.js'` (or any file)     | that file isn't created yet, or the name/capitalization doesn't match the import |
| `secret option required for sessions`                       | `SESSION_SECRET` is missing (no longer happens: a secret is now made and saved)  |
| `Failed to lookup view "cart"`                              | `client/views/cart.ejs` is missing or misspelled                                 |
| `cart is not defined` / `products is not defined` in a page | the page uses a variable the controller didn't pass in `res.render`              |
| Every page sends you to `/login`, even after logging in     | `app.use(sessionMiddleware)` is missing or comes after the routes                |

---

## 8. Done: the frontend (client views)

The PDF requires a template from the zip, so the **Red Leaves** structure stays
recognizable. I'm restyling it, not replacing it.

**Rule for this part: don't change any server files.** The backend is done and
tested. Every page only has to use the variables, field names and URLs in 8.1.

### 8.1 Page contract (what each page receives and must send)

Every page is placed inside `layout.ejs` (express-ejs-layouts), so **page files must
not contain `<!DOCTYPE>`, `<html>`, `<head>` or `<body>`.** The layout also receives
`userid` on every page (the logged-in userid, or `null` when logged out).

| Page file      | Rendered by                      | Variables it receives                       | Must contain                                                                                                                                                                                                               |
| -------------- | -------------------------------- | ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `layout.ejs`   | every page                       | `title`, `userid`, `body`                   | `<%- body %>`; nav with Logout (`/logout`) when `userid`, Login/Register links when not                                                                                                                                    |
| `login.ejs`    | GET/POST `/login`                | `title`, `error`, `message`, `userid`       | form `POST /login` with `userid`, `password`; show `error` and `message`; link to `/register`                                                                                                                              |
| `register.ejs` | GET/POST `/register`             | `title`, `error`, `first`, `last`, `userid` | form `POST /register` with `first`, `last`, `userid`, `password`, `password2`; show `error`; link to `/login`                                                                                                              |
| `products.ejs` | GET `/products`                  | `title`, `products` (array)                 | for each product: link `/solopage/<code>`, image `/images/<image>`, name, price, form `POST /cart/add/<code>`; link to `/cart`                                                                                             |
| `solopage.ejs` | GET `/solopage/:code`            | `title`, `product`                          | image, name, full description, price, form `POST /cart/add/<code>`                                                                                                                                                         |
| `cart.ejs`     | GET `/cart`                      | `title`, `items` (array), `total` (number)  | per item: image, name, price, form `POST /cart/update/<code>` with `quantity` (0–99), subtotal (`price × quantity`), form `POST /cart/delete/<code>`; grand total; **Place Order** link to `/thankyou`; empty-cart message |
| `thankyou.ejs` | GET `/thankyou`                  | `title`                                     | "Thank you for your order"; **Continue Shopping** link to `/products`                                                                                                                                                      |
| `about.ejs`    | GET `/about`                     | `title`                                     | my full name (Jamar Brown)                                                                                                                                                                                                 |
| `contact.ejs`  | GET `/contact`                   | `title`                                     | email contact form (doesn't have to send)                                                                                                                                                                                  |
| `notfound.ejs` | any unknown URL, missing product | `title`                                     | "Page not found" + link to `/products`                                                                                                                                                                                     |

Each item in `products`, `product` and `items` has: `code`, `name`, `price`,
`image`, `quantity` (and `description` for catalog products). Show prices with
`.toFixed(2)`. Print text with `<%= %>`, never `<%- %>` (except `body` in the layout).

**Delete `client/views/index.ejs`** (nothing uses it).

### Keep from Red Leaves

- `#header` with the `#buttons` nav bar
- `#logo`: rename "BMCC ELECTRONICS" to my store's name, with a new slogan
- the image slider (`#slider`, nivo slider) with my own banner images
- the two-column `#content` layout (`#left` and `#right`)
- `#footer` **with the "Designed by Free Web Templates" credit** (the license requires it)

### Bring in from my old store

- Background `Computer_website_background.jpg` with a dark overlay
- Colors: blue nav `#2649c6`, red buttons with dark-red hover, white text on dark
- My product photos → `client/public/images/`
- Cart table layout: image | name | qty | price | subtotal | remove
- Keep my class names so my CSS still works: `card`, `container`, `center`, `button1`,
  `button2`, `greyText`, `content-box`, `product-container`, `nav-button`, `active`
- Merge my 4 CSS files and the template's `styles.css` into `client/public/css/styles.css`

### Shared pieces

| File                       | What it holds                                                                                             |
| -------------------------- | --------------------------------------------------------------------------------------------------------- |
| `layout.ejs`               | the page shell; includes the header above `<%- body %>` and the footer below                              |
| `partials/header.ejs`      | logo + nav. Logged in: Home, Products, About, Contact, Cart (count), Logout. Logged out: Login, Register. |
| `partials/footer.ejs`      | Red Leaves footer + credit + my name                                                                      |
| `partials/productCard.ejs` | one product card, used in a loop on `products.ejs`                                                        |

For the cart count in the nav, **replace** the small `res.locals.userid` middleware
in `app.js` (from 7.8) with this version:

```js
import Cart from "./models/Cart.js";
// ...
app.use(async (req, res, next) => {
  res.locals.userid = req.session.userid || null;
  res.locals.cartCount = req.session.userid
    ? (await Cart.find({ userid: req.session.userid })).reduce(
        (n, i) => n + i.quantity,
        0,
      )
    : 0;
  next();
});
```

### Product card

Use the card from my Code Path events project (`xenoblade1_Locations/client/src/components/Event.jsx`
and `css/Event.css`). It's React, so convert it: `className` → `class`, `{value}` → `<%= value %>`.

```ejs
<%# client/views/partials/productCard.ejs %>
<article class="event-information">
  <a href="/solopage/<%= p.code %>">
    <img class="event-image" src="/images/<%= p.image %>" alt="<%= p.name %>" loading="lazy">
  </a>
  <div class="event-content">
    <h3><a href="/solopage/<%= p.code %>"><%= p.name %></a></h3>
    <p class="event-description">
      <%= p.description.length > 120 ? p.description.slice(0, 120) + "..." : p.description %>
    </p>
    <p class="event-date">$<%= p.price.toFixed(2) %></p>
    <form method="POST" action="/cart/add/<%= p.code %>">
      <button class="button1" type="submit">Add to Cart</button>
    </form>
  </div>
</article>
```

```ejs
<%# in products.ejs %>
<section class="events-grid">
  <% products.forEach((p) => { %>
    <%- include("partials/productCard", { p }) %>
  <% }) %>
</section>
```

From `Event.css`, keep `.events-grid`, `.event-information`, `.event-image`,
`.event-content`, `.event-date` and the phone `@media` rule.

### Cart page

- Quantity: `<input type="number" name="quantity" min="0" max="99">` + an **Update** button, in a form posting to `/cart/update/<code>`.
- **Remove** button (`button2` style) in a form posting to `/cart/delete/<code>`.
- Subtotal per row: `price × quantity`. Grand total: the `total` the controller passes in.
- **Place Order** link to `/thankyou`.

### Optional: deal countdown

Only after everything else works. My countdown from the same Code Path project can
show "Deal ends in 2d 5h 13m" on some products. The catalog schema has no deal
field, so the end dates would go in a separate `deals.json` file (product code → end
date). Skip it if time is short.

### Phones

The template is fixed at 1018px wide. Use `max-width: 1018px; width: 100%;` plus
small-screen rules.

---

## 9. Tests

### 9.1 Browser tests

Do these by hand in the browser. 🔴 = graded directly (session validation).

| #     | Test                                                                    | Expected                                              | When      |
| ----- | ----------------------------------------------------------------------- | ----------------------------------------------------- | --------- |
| 🔴 1  | Open `/products` logged out                                             | sent to `/login`                                      | after 7.8 |
| 🔴 2  | Same for `/`, `/cart`, `/solopage/1`, `/about`, `/contact`, `/thankyou` | all sent to `/login`                                  | after 7.8 |
| 3     | Register a new user                                                     | saved in `login`; password is a hash (check in Atlas) | after 7.9 |
| 4     | Register the same userid again                                          | error, no second user                                 | after 7.9 |
| 5     | Log in with the wrong password                                          | error, stay on login                                  | after 7.9 |
| 6     | Log in with the right password                                          | go to `/products`                                     | after 7.9 |
| 7     | Add the same item twice                                                 | cart shows quantity 2 in one row                      | after 7.9 |
| 8     | Change a quantity on the cart page                                      | subtotal and grand total update                       | after 7.9 |
| 9     | Delete an item                                                          | gone from the page and from `cart`                    | after 7.9 |
| 10    | Place Order                                                             | thank-you page; this user's cart rows deleted         | after 7.9 |
| 🔴 11 | Log out, press Back, refresh                                            | still sent to `/login`                                | after 7.9 |
| 🔴 12 | Two users (second in a private window) add different items              | each sees only their own cart                         | after 7.9 |
| 13    | Open `/solopage/9999`                                                   | "not found" page, no crash                            | after 7.9 |
| 14    | Run `npm run seed` twice                                                | still 48 products, no duplicates                      | anytime   |
| 15    | Deal countdown (if built)                                               | counts down; expired deals say so                     | after 8   |

### 9.2 Postman tests

Start the server first (`npm run dev` in `server/`). Base URL: `http://localhost:3002`.

**Postman settings:**

- **Turn off "Automatically follow redirects"** (Settings → General), so you see the
  `302` and its `Location` header instead of the page it leads to.
- Form requests: **Body → `x-www-form-urlencoded`**, using the field names below.
- Postman keeps the login cookie (`connect.sid`) automatically, so log in once
  (request 6) and the next requests are logged in. Request 16 logs out.
- The site returns HTML pages, not JSON. Check the **status code** and the
  **`Location` header**.
- Requests that render a page (200, 400, 401, 404, 409) need the page files from
  section 8. Without them they return 500 `Failed to lookup view`. The redirect-only
  requests work now.

| #   | Request                             | Body (`x-www-form-urlencoded`)                                                     | Expected                                                                   |
| --- | ----------------------------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| 1   | GET `/products` (not logged in)     | —                                                                                  | `302`, Location `/login`                                                   |
| 2   | POST `/register`                    | `first`=Test, `last`=User, `userid`=test1, `password`=pass123, `password2`=pass123 | `302`, Location `/login?registered=1`                                      |
| 3   | POST `/register` (same again)       | same as 2                                                                          | `409`, "That userid is already taken."                                     |
| 4   | POST `/register`                    | same as 2 but `userid`=test2, `password2`=nope                                     | `400`, passwords don't match                                               |
| 5   | POST `/login`                       | `userid`=test1, `password`=wrong                                                   | `401`, "Wrong userid or password."                                         |
| 6   | POST `/login`                       | `userid`=test1, `password`=pass123                                                 | `302`, Location `/products`; cookie `connect.sid` saved                    |
| 7   | GET `/products`                     | —                                                                                  | `200`, all 48 products                                                     |
| 8   | POST `/cart/add/1` (send twice)     | —                                                                                  | `302`, Location `/products`; Atlas `cart` row for item 1 has `quantity: 2` |
| 9   | GET `/cart`                         | —                                                                                  | `200`, shows the subtotal and grand total                                  |
| 10  | POST `/cart/update/1`               | `quantity`=5                                                                       | `302`, Location `/cart`; quantity now 5                                    |
| 11  | POST `/cart/update/1`               | `quantity`=abc                                                                     | `302`, Location `/cart`; quantity still 5                                  |
| 12  | POST `/cart/delete/1`               | —                                                                                  | `302`, Location `/cart`; row gone                                          |
| 13  | GET `/solopage/9999`                | —                                                                                  | `404`, not found page                                                      |
| 14  | GET `/nothing-here`                 | —                                                                                  | `404`, not found page                                                      |
| 15  | GET `/thankyou` (add an item first) | —                                                                                  | `200`; this user's `cart` rows deleted                                     |
| 16  | GET `/logout`, then GET `/products` | —                                                                                  | `302` to `/login`, then `302` to `/login`                                  |

---

## 10. Before submitting

✅ **Submitted and passed.** This list is kept as the record of what was checked.

- [ ] All 15 browser tests pass (or 14 without the countdown).
- [x] All 16 Postman requests give the expected result.
- [ ] Products and solopages come from MongoDB, not hard-coded HTML.
- [ ] `products.ejs` links to each solopage and to the cart.
- [ ] About page has my full name.
- [ ] No Sony, LG, Toshiba or Dante items anywhere.
- [ ] No leftover template text or images: no "Lorem ipsum", no "BMCC ELECTRONICS".
- [ ] Footer keeps the "Designed by Free Web Templates" credit.
- [x] `README.md` explains: `cd server`, `npm install`, create `.env` (from `.env.example`), `npm run seed`, `npm start`.
- [ ] The zip **includes** `server/data/catalog.json`.
- [ ] The zip **does not include** `node_modules` or `.env`.
- [ ] Unzip into an empty folder, follow the README, click through the tests once more.
- [x] ~~Ask the professor whether they need a working database login.~~ Not needed anymore: the project uses local MongoDB and runs without `.env`.

---

## 11. JavaScript notes for a Java programmer

JavaScript classes work like Java classes: `new ShoppingCart("jah")` makes an object
that remembers `"jah"`, and its methods use it through `this`. These are the
differences that matter in this project.

| Rule                                                                            | Why                                                                                                                                                               |
| ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Put `await` in front of every database call**, and make the function `async`. | Without `await` you get a pending Promise instead of the data. It's always "truthy", so `if (user)` is always true. Nothing crashes; the logic is silently wrong. |
| **Pass arguments in the PDF's order: `userid` first.**                          | JavaScript matches arguments by position only (no overloading). `addItem("5")` puts `"5"` in the userid slot.                                                     |
| **Everything from a form or URL is a string.**                                  | `"3" + 1` is `"31"`. Check with `/^\d{1,2}$/`, then convert with `Number()`.                                                                                      |
| **Use `===`, not `==`.**                                                        | `===` checks type and value, like `.equals()`. `"5" == 5` is true; `"5" === 5` is false.                                                                          |
| **Make a new `ShoppingCart` inside each controller function.**                  | One shared cart at the top of a file would mix every user's items together (test 12 fails).                                                                       |
| **Call methods as `cart.getTotal()`.**                                          | Saving `cart.getTotal` in a variable and calling it later loses `this`.                                                                                           |
| **Imports need `./` or `../` and the `.js` ending.**                            | `import Cart from "../models/Cart.js"`. Missing `.js` = "Cannot find module".                                                                                     |
| **Match filename capitalization exactly.**                                      | My Mac ignores case, but Linux (servers, possibly the grader) doesn't. `login.js` ≠ `Login.js`.                                                                   |
| `export default` vs `export function`                                           | `export default` → `import Cart from ...` (no braces). Named export → `import { connectDatabase } from ...` (braces, exact name).                                 |

---

## 12. Prompt for a new chat

> I'm Jah, a CIS student at BMCC. My **CIS485 project** is a **Node.js +
> Express 5 + EJS + MongoDB (Mongoose 9)** computer-parts store with login,
> registration, sessions and a web shopping cart. I'll attach the assignment PDF,
> the Red Leaves template, my old HTML/CSS/JS store, and this plan
> (`CIS485-2-final-plan-and-build-record.md`).
>
> **Status:** the project **passed** according to the original PDF (section 1). It has
> local MongoDB (no Atlas, `.env` optional), models, `catalog.json` (48 products),
> seed, the `Login` and `ShoppingCart` classes, session config, `requireLogin`, all
> controllers and routes, every EJS page, a search bar, a category filter and a
> weekly sale countdown. Don't change working files unless the next step needs it.
>
> **What I need help with:**
>
> 1. **Part 7: the checkout page.** Add a checkout page between the cart and the
>    thank-you page, following the new instructions I'll attach. Placing the order
>    should be a `POST`, not the current `GET /thankyou` link. Keep the
>    client/server layout and use the `ShoppingCart` class for all cart changes.
>
> How I like to work:
>
> - My OOP background is **Java**. Compare to Java when it helps; no game or other analogies.
> - I have carpal tunnel: give copy-paste blocks and small precise edits.
> - Explain each piece in plain English. I want to understand it, not vibe code.
>
> **Security: section 3 only.** No CSRF, 2FA, rate limiters or helmet.
