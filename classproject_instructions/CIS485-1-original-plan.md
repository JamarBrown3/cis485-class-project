# CIS485 Plan 1 of 2: The Original Plan (before building)

*Written 29 October 2026 for Jamar (Jah) Brown, before any code existed.*

> **What this file is:** the first plan for the store project. It covers what to
> build, which old code to reuse, the design ideas and the startup steps. It was
> written **before** the project was built, so it is kept only as a record of how
> the project was planned.
>
> **Status:** finished. The project was built from this plan and **passed**
> according to the original assignment PDF (`CIS485-ProjectV2.pdf`).
>
> **For what was actually built, read Plan 2:**
> [`CIS485-2-final-plan-and-build-record.md`](CIS485-2-final-plan-and-build-record.md).
> Where the two files disagree, Plan 2 and the real code are correct.
>
> **What changed after this plan:**
>
> - The project uses **48** products, not 52.
> - The deal countdown became a **weekly sale countdown**, so no `deals.json` was needed.
> - There is no `index.ejs` landing page; `/` goes straight to `/products`.
> - The database moved from **MongoDB Atlas to MongoDB on the computer**, so the
>   professor can run it without an Atlas login. `.env` is now optional.
> - The checkboxes below were never ticked in this file. The finished results are
>   in Plan 2.

Sources used:
- the assignment PDF (`CIS485-ProjectV2.pdf`)
- my old **Online Computer Parts Store** (HTML/CSS/JS, cart in localStorage)
- the required **Red Leaves** template ("BMCC ELECTRONICS")

---

## 0. Check with the professor first: React or not?

The assignment PDF only asks for **Node.js + EJS + MongoDB**. React isn't
mentioned anywhere, and every required page is an `.ejs` file.
- Using React **and** EJS in one small project makes it twice the work: two ways of
  drawing pages.
- **Recommendation:** use **Express + EJS + Mongoose only**. That matches the grading
  sheet exactly and is the fastest path. Save React for REV.
- If the professor really wants React too, ask what it should be used for (for
  example, one React widget on the cart page) before building anything with it.

---

## 0B. How much is already done? About 4 out of 10 (roughly 35–45%)

| Part | Already done | Where it comes from |
|---|---|---|
| Product data (52 items: names, descriptions, prices) | **100%** | old store `js/products1–4.js` |
| Product images | **100%** | old store `images/` |
| Product card design | **90%** | **Xenoblade card** (`Event.jsx` + `Event.css`), see 6B |
| Countdown timer | **90%** | **Xenoblade `Countdown.jsx`**, reused for deal timers, see 6D |
| Navigation bar | **70%** | old store `links.js` + Red Leaves `#buttons`, see 6C |
| Cart page layout | **60%** | old store `cart.js` table |
| About and contact pages | **60%** | old store `about.html`, `contact.html` (add member names) |
| MongoDB models | 0%, but **easy** | the PDF gives the exact schemas (section 2) |
| Login, register, logout, sessions | 0%, but **I've already learned it** | the same ideas as REV, simpler (no CSRF/2FA needed here) |
| Cart saved in MongoDB (ShoppingCart class) | 0% | the code is drafted in section 3 |
| Converting pages to EJS | 0% | mostly copy-paste plus `<%= %>` |

**What's left is mostly wiring, not designing:** about 25–35 hours over 3 weeks.

**Folder structure:** REV's server style (routes/, controllers/, models/) with
templates in `client/views/` and browser assets in `client/public/`. The client
folder is not a React app and needs no npm package. Express renders the EJS
pages. One app, one `npm start` from `server/`.

---

## 0C. 🛑 Security scope: keep it simple (AI assistants, read this)

This is a **class project**, not REV. **Do NOT add** REV-level security. That means:
- no CSRF tokens
- no 2FA or 6-digit codes
- no per-account login counters, rate-limit packages, helmet configs or
  `sanitizeFilter` setups
- no custom security middleware beyond `requireLogin`

**The ONLY security this project needs:**
1. **Argon2 password hashing** (the `argon2` package): `argon2.hash()` when
   registering, `argon2.verify(hash, password)` when logging in. Never store the
   real password.
2. **Sessions** with `express-session` + `connect-mongo`:
   - `req.session.regenerate()` on login
   - `req.session.destroy()` on logout
   - cookie set to `httpOnly: true`, `sameSite: "lax"`
3. **A `requireLogin` middleware** on every page except `/login` and `/register`.
4. **Secrets in `.env`** (`MONGODB_URI`, `SESSION_SECRET`), with `.env` listed in
   `.gitignore`.
5. **Small sensible habits that are already in this plan:**
   - cart actions use POST forms
   - quantities are checked as whole numbers from 0 to 99
   - prices come from the catalog, not the form
   - cart queries always use the session's `userid`
   - EJS shows user text with `<%= %>`

If something isn't on this list, **don't add it**. Ask Jah first.

---

## 1. Grading checklist (straight from the PDF)

**Pages (all `.ejs`):**
- [ ] `login.ejs`: log in, plus a link to register. On success, go to products (or index).
- [ ] `register.ejs`: first, last, userid, password. **Duplicate userids are refused.**
  Link back to login. Saved in the **login** collection.
- [ ] `index.ejs` (optional): the landing page after login.
- [ ] `products.ejs`: built **from the catalog collection**. Each item links to its
  **solopage** and has an **Add to Cart** button. Links to the cart.
- [ ] `solopage.ejs`: one item, built **from the catalog collection** (at least 5
  items, each with its own solopage).
- [ ] `about.ejs`: the **complete names of every group member**.
- [ ] `contact.ejs`: an email contact form (it doesn't have to work).
- [ ] `cart.ejs`: image, name, price, quantity (changeable), delete, a **subtotal per
  item**, the **grand total**, and a **Place Order** link to `/thankyou`.
- [ ] `thankyou.ejs`: "Thank you for your order", a **Continue Shopping** link to
  `/products`, and **all of this user's cart items deleted**.

**Functionality:**
- [ ] **Add to cart:** first click adds the item with quantity 1; each click after
  that adds 1 more.
- [ ] **Session validation:** every page except login and register requires being
  logged in.
- [ ] **Logout** link that ends the session and goes back to login.
- [ ] The **`ShoppingCart` class** is used for ALL cart reads and changes, with all 8
  methods filled in.
- [ ] The **`Login` class** is used for ALL login-collection reads and changes, with
  all 4 methods filled in.
- [ ] The **catalog collection is loaded from `catalog.json`**: at least 4 items,
  each description at least 5 words.
- [ ] Submit one zip, and **include `catalog.json`**.

**Penalties to avoid:**
- [ ] **No Sony, LG, Toshiba or Dante TVs** (the PDF's sample items): **−20 points.**
  My computer parts are completely different, so I'm safe.
- [ ] Change **all** images, prices, names and descriptions from the template.
- [ ] Use the template from the provided zip (Red Leaves).

---

## 2. Required schemas

Keep these field names exactly. Set the collection names explicitly, because the PDF
says "login", "catalog" and "cart", and Mongoose would otherwise make them plural
("logins", "catalogs", "carts").

```js
// models/Login.js
const loginSchema = new mongoose.Schema(
  { first: String, last: String, userid: String, password: String },
  { collection: "login" },
);
loginSchema.index({ userid: 1 }, { unique: true }); // blocks duplicate userids even in a race

// models/Catalog.js
const catalogSchema = new mongoose.Schema(
  { code: String, name: String, description: String, price: Number, quantity: Number, image: String },
  { collection: "catalog" },
);

// models/Cart.js
const cartSchema = new mongoose.Schema(
  { userid: String, code: String, name: String, price: Number, quantity: Number, image: String },
  { collection: "cart" },
);
cartSchema.index({ userid: 1, code: 1 }, { unique: true }); // one cart row per user per item
```

**Passwords:** store an **Argon2 hash** (the `argon2` package, same as REV) in the `password` field. It's
still a String, so it matches the required schema. Never store the real password.
That habit carries over from REV.

---

## 3. The two required classes

**New to JavaScript classes? Read section 3B first** (Java comparisons + Soul
Hackers examples).

The PDF's method list doesn't pass `userid` to `getTotal`, `emptyCart` or
`printCart`, so the cart class remembers the user it was created for.

```js
// classes/ShoppingCart.js
import Cart from "../models/Cart.js";
import Catalog from "../models/Catalog.js";

export default class ShoppingCart {
  constructor(userid) { this.userid = userid; this.items = []; }

  // Add newqty of an item (default 1). Clicking again adds 1 more.
  async addItem(userid = this.userid, itemID, newqty = 1) {
    const product = await Catalog.findOne({ code: itemID });
    if (!product) return null;
    return Cart.findOneAndUpdate(
      { userid, code: itemID },
      { $inc: { quantity: newqty },
        $setOnInsert: { name: product.name, price: product.price, image: product.image } },
      { upsert: true, new: true },
    );
  }
  async findItem(userid = this.userid, itemID) { return Cart.findOne({ userid, code: itemID }); }
  async delItem(userid = this.userid, itemID) { return Cart.deleteOne({ userid, code: itemID }); }
  async setItemQty(userid = this.userid, itemID, newQty) {
    if (newQty <= 0) return this.delItem(userid, itemID);
    return Cart.findOneAndUpdate({ userid, code: itemID }, { $set: { quantity: newQty } }, { new: true });
  }
  async getCart(userid = this.userid) {
    this.items = await Cart.find({ userid }).sort({ name: 1 });
    return this.items;
  }
  getTotal() { return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0); }
  async emptyCart() { await Cart.deleteMany({ userid: this.userid }); this.items = []; }
  printCart() { this.items.forEach((item) => console.log(`${item.name} x${item.quantity} = $${(item.price * item.quantity).toFixed(2)}`)); }
}
```

The price is copied from the **catalog**, never from the form, so nobody can set
their own price.

```js
// classes/Login.js
import argon2 from "argon2";
import LoginModel from "../models/Login.js";

export default class Login {
  constructor() { this.model = LoginModel; }
  async addUser(userid, passwd, first = "", last = "") {
    if (await this.findUser(userid)) return false;   // duplicate userid
    const password = await argon2.hash(passwd);           // Argon2id by default
    await this.model.create({ first, last, userid, password });
    return true;
  }
  async getUser(userid) { return this.model.findOne({ userid }); }
  async findUser(userid) { return Boolean(await this.model.exists({ userid })); }
  async checkPassword(userid, passwd) {             // extra helper for the login route
    const user = await this.getUser(userid);
    return user ? argon2.verify(user.password, passwd) : false; // note: hash first, then password
  }
}
```

---

## 3B. OOP in JavaScript for a Java programmer (Soul Hackers edition)

I know OOP from **Java**, not JavaScript. This section maps the project's classes
to Java and to Shin Megami Tensei: Soul Hackers, so the code in sections 2 and 3
makes sense before I write it.

### Class vs. instance

| Soul Hackers | This project | Java |
|---|---|---|
| A **Demon Compendium** entry for Pixie: the blueprint for every Pixie | the schema in `models/Catalog.js` | `class Product { ... }` |
| The actual Pixie in **my** stock | one document in the `catalog` collection | `new Product(...)` |
| My COMP's item bag, belonging to **one** summoner | `new ShoppingCart(userid)` | `new ShoppingCart(userid)` |
| The shop's price list in macca | the `catalog` collection | a database table |

The schema is the Compendium page: it says every product has a code, name, price
and so on. Each of my 48 products is one demon built from that page.

### Two kinds of "class" in this project

- **Models** (`Login`, `Catalog`, `Cart` in `models/`) are made by Mongoose. They
  work like a Java DAO with **static** methods that talk to the database:
  `Catalog.find()`, `Catalog.findOne({ code })`, `Cart.deleteMany({ userid })`.
- **My classes** (`Login` and `ShoppingCart` in `classes/`) are the ones the PDF
  requires. They are ordinary objects that **use** the models. The routes call my
  classes, never the `login` or `cart` models directly.

### ShoppingCart = my item bag

```java
// Java
public class ShoppingCart {
    private String userid;
    private List<CartItem> items = new ArrayList<>();

    public ShoppingCart(String userid) { this.userid = userid; }

    public double getTotal() {
        double sum = 0;
        for (CartItem i : items) sum += i.price * i.quantity;
        return sum;
    }
}
```

```js
// JavaScript: same idea, no types, no "private" keyword needed
export default class ShoppingCart {
  constructor(userid) { this.userid = userid; this.items = []; }

  getTotal() {
    return this.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  }
}
```

- **`constructor(userid)`**: the bag is issued to one summoner. Every method knows
  whose bag it is through `this.userid`, exactly like Java's `this.userid`.
- **`addItem`**: like buying Medicine. The first purchase shows `Medicine x1`;
  buying another makes it `Medicine x2`, not a second Medicine slot. The unique
  index on `userid` + `code` in `models/Cart.js` enforces that.
- **`getTotal`**: adds up the macca for everything in the bag.
- **`emptyCart`**: checkout. The bag is cleared after the thank-you page.
- **`printCart`**: opening the item menu to look.
- **The price comes from the catalog, not the form**: the shop sets the price; the
  player can't tell the shopkeeper what Medicine costs.

### Login = the gatekeeper

The `Login` class is the guard at the door of a hidden area. `addUser` registers a
new summoner, `findUser` checks whether that name is already taken, and `getUser`
pulls up their record. `requireLogin` (section 5) is the guard on every other area:
no pass, and I'm sent back to the entrance (`/login`).

### Java habits that change in JavaScript

| Java | JavaScript |
|---|---|
| `public class` | `export default class` (lets other files `import` it) |
| Types (`String`, `double`) | No types. The Mongoose schema does the type checking. |
| Method overloading for optional arguments | Default values: `addItem(userid, itemID, newqty = 1)` |
| `private` fields | Fields are public by convention. `#field` exists, but this project doesn't need it. |
| A blocking database call | `await`: "wait for Atlas to answer before the next line." Any method that talks to the database is `async`, and callers must `await` it. |
| `static` methods like `Product.findAll()` | Mongoose models already work this way: `Catalog.find()` |
| Forgetting `new` is a compile error | Forgetting `await` is **not** an error: you silently get a Promise instead of the data. If something prints `Promise { <pending> }`, a missing `await` is the cause. |

### A full trip: what happens when I click Add to Cart

Like pressing **Buy** at a shop counter: the request walks through each layer, and
each layer has one job. (Preview of Week 2 code; exact names may change.)

| Step | File | Soul Hackers | What it does |
|---|---|---|---|
| 1 | `products.ejs` | pressing Buy on Medicine | the form sends `POST /cart/add/5` |
| 2 | `routes/cart.js` | the shop's door | matches the URL and picks the controller |
| 3 | `middleware/requireLogin.js` | the guard checks my pass | no `userid` in the session → back to `/login` |
| 4 | `controllers/cartController.js` | the shopkeeper | creates **my** bag and asks it to add the item |
| 5 | `classes/ShoppingCart.js` | my item bag | looks up the real price, then adds 1 or makes a new row |
| 6 | `models/Cart.js` | the bag's storage rules | Mongoose turns the call into a MongoDB command |
| 7 | Atlas | the save file | the `cart` collection now holds `Medicine x1` |

```js
// routes/cart.js: the door
router.post("/cart/add/:code", requireLogin, cartController.add);

// controllers/cartController.js: the shopkeeper
export async function add(req, res) {
  const cart = new ShoppingCart(req.session.userid);        // issue the bag to whoever is logged in
  await cart.addItem(req.session.userid, req.params.code);  // newqty defaults to 1
  res.redirect("/products");
}
```

In Java terms: the route is a servlet mapping, the controller is the servlet's
`doPost`, `ShoppingCart` is a service class, and the model is the DAO.

### Login side by side with Java

```java
// Java (with a made-up UserDao)
public boolean addUser(String userid, String passwd, String first, String last) {
    if (userDao.findByUserid(userid) != null) return false;   // name already taken
    String hash = Argon2.hash(passwd);
    userDao.insert(new User(first, last, userid, hash));
    return true;
}
```

```js
// JavaScript (classes/Login.js)
async addUser(userid, passwd, first = "", last = "") {
  if (await this.findUser(userid)) return false;   // name already taken
  const password = await argon2.hash(passwd);      // never store the real password
  await this.model.create({ first, last, userid, password });
  return true;
}
```

Same steps in the same order. The differences: no types, `async`/`await` on every
database call, default values (`first = ""`) instead of a second overloaded method,
and `{ first, last, userid, password }` is shorthand for
`{ first: first, last: last, userid: userid, password: password }`.

### One bag per request, never one shared bag

```js
// ❌ WRONG: one cart at the top of the file, shared by every visitor
const cart = new ShoppingCart();
// Every summoner would be stuffing items into the SAME bag. Test 12 in 8B fails.

// ✅ RIGHT: a new cart inside each controller, for the logged-in user
const cart = new ShoppingCart(req.session.userid);
```

Java comparison: like storing per-user data in a servlet's instance field instead
of in the session. The object is cheap to create because the real data lives in
MongoDB; the `ShoppingCart` object is just my handle on it for one request.

### The missing-`await` trap (the bug I'm most likely to hit)

```js
// ✅ with await: user is the record, or null if nobody has that userid
const user = await this.model.findOne({ userid });

// ❌ forgot await: taken is NOT the user, it's a pending query object
const taken = this.model.findOne({ userid });
if (taken) return false;  // ALWAYS true, so EVERY new userid looks "already taken"
```

In Java, `userDao.findByUserid(id)` blocks and gives back a `User` or `null`. In
JavaScript, a database call gives back a **Promise** (think `CompletableFuture`)
right away, and `await` is what waits for the real answer. A Promise is an object,
so it's always truthy. Nothing crashes; the logic is just wrong. Rule: **every
model call gets `await`, and every function that uses `await` is `async`.**

### `this` gets lost when a method is passed around

```js
const cart = new ShoppingCart("jah");
const total = cart.getTotal;   // just the function, detached from the bag
total();                       // TypeError: Cannot read properties of undefined (reading 'items')

const fixed = () => cart.getTotal();   // ✅ an arrow function keeps the bag attached
```

In Java, `cart::getTotal` remembers `cart`. In JavaScript, `this` is decided by
**how the method is called** (`cart.getTotal()`), not where it was written. So
always call methods as `cart.something()` and don't hand bare methods to Express.

### Default parameters, and a trap in section 3's `addItem`

```js
async addItem(userid = this.userid, itemID, newqty = 1) { ... }

cart.addItem("jah", "5");        // ✅ userid "jah", item "5", qty 1
cart.addItem(undefined, "5");    // ✅ userid falls back to this.userid
cart.addItem("5");               // ❌ "5" becomes the USERID and itemID is undefined
cart.addItem(null, "5");         // ❌ null is NOT replaced: defaults only kick in for undefined
```

Java would use overloads (`addItem(itemID)` and `addItem(userid, itemID, qty)`) and
the compiler would pick the right one. JavaScript matches arguments **by position
only**. The PDF requires `userid` first, so the controllers always pass
`req.session.userid` first.

### Everything from a form or URL is a string

```js
req.params.code      // "5"   (from /cart/add/5)
req.body.quantity    // "3"   (from <input type="number">)

"5" === 5            // false: === checks type AND value (use it, like .equals())
"5" == 5             // true:  == converts types (avoid it)
"3" + 1              // "31":  string + number glues text together
Number("3") + 1      // 4

/^\d{1,2}$/.test("3")    // true   whole numbers 0–99 only
/^\d{1,2}$/.test("100")  // false
/^\d{1,2}$/.test("2.5")  // false
/^\d{1,2}$/.test("-1")   // false
```

Java comparison: `request.getParameter("quantity")` is also always a `String`, and
you'd call `Integer.parseInt()`. Same idea: check the text with the regex first,
then convert with `Number()`. Product codes stay strings because the schema says
`code: String`.

### Arrow functions = Java lambdas

```java
// Java
double total = items.stream().mapToDouble(i -> i.price * i.quantity).sum();
```

```js
// JavaScript (ShoppingCart.getTotal)
const total = this.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
```

`i -> ...` becomes `(i) => ...`. `reduce` walks the list carrying a running `sum`
that starts at `0`, like adding up the macca for each stack in the bag.

### Imports = Java packages, with two rules

```js
import Cart from "../models/Cart.js";                     // default export: any name, no braces
import { connectDatabase } from "./config/database.js";   // named export: exact name, in braces
```

- Paths are **relative** (`./` or `../`) and must end in **`.js`**. Leaving off
  `.js` is a "Cannot find module" error.
- A file has at most one `export default` (like one public class per Java file),
  plus any number of named exports.

---

## 4. Folder layout

```
cis485-store/
├─ .gitignore
├─ README.md
├─ client/
│  ├─ views/
│  │  ├─ partials/         header.ejs, footer.ejs, productCard.ejs, dealCountdown.ejs
│  │  └─ login.ejs register.ejs index.ejs products.ejs solopage.ejs
│  │     about.ejs contact.ejs cart.ejs thankyou.ejs
│  └─ public/
│     ├─ css/styles.css    Red Leaves styles + my store's colors
│     ├─ js/countdown.js   Optional browser countdown script
│     ├─ lib/              jquery + nivo slider from the template
│     └─ images/           Template layout images + my product photos
└─ server/
   ├─ package.json
   ├─ package-lock.json
   ├─ .env                 Private MONGODB_URI and SESSION_SECRET
   ├─ .env.example         Empty placeholders; safe to commit
   ├─ app.js               EJS, static files, form parsing; sessions/routes later
   ├─ server.js            Connect to MongoDB, then listen
   ├─ config/database.js
   ├─ models/              Login.js, Catalog.js, Cart.js
   ├─ classes/             Login.js, ShoppingCart.js
   ├─ controllers/         authController.js, shopController.js, cartController.js
   ├─ middleware/          requireLogin.js
   ├─ routes/              auth.js, shop.js, cart.js
   ├─ data/catalog.json    REQUIRED in the zip
   └─ scripts/seed.js      Loads catalog.json when explicitly requested
```

**Packages:** `express ejs mongoose express-session connect-mongo argon2 dotenv`

**Path convention for the rest of this plan:** `views/...` means
`client/views/...`; `public/...` means `client/public/...`. Models, classes,
controllers, middleware, and routes are under `server/`. Browser asset URLs still
look like `/css/styles.css` and `/images/example.webp`.

**How the pieces connect:** a route chooses the controller; the controller uses
the required Login/ShoppingCart classes (or the Catalog model for products), then
calls `res.render()` with data. EJS builds HTML using reusable header, footer,
and card partials. Existing template styling and the reuse plan in section 6
remain the visual design.

---

## 5. Routes

| Method | Path | Login needed | What it does |
|---|---|---|---|
| GET | `/login` | no | show login |
| POST | `/login` | no | check the password → `req.session.regenerate()` → save userid → go to `/products` |
| GET | `/register` | no | show register |
| POST | `/register` | no | `Login.addUser`; a duplicate shows an error; success goes to `/login` |
| GET | `/logout` | yes | `req.session.destroy()` → go to `/login` |
| GET | `/` or `/index` | yes | landing page |
| GET | `/products` | yes | `Catalog.find()` → `products.ejs` |
| GET | `/solopage/:code` | yes | `Catalog.findOne({ code })` → `solopage.ejs` (404 if missing) |
| POST | `/cart/add/:code` | yes | `cart.addItem(...)` → go to `/products` (or `/cart`) |
| GET | `/cart` | yes | `cart.getCart()`, `cart.getTotal()` → `cart.ejs` |
| POST | `/cart/update/:code` | yes | `cart.setItemQty(...)` (whole number from 0 to 99) |
| POST | `/cart/delete/:code` | yes | `cart.delItem(...)` |
| GET | `/thankyou` | yes | `cart.emptyCart()` → `thankyou.ejs` |
| GET | `/about`, `/contact` | yes | static pages |

**Session check**, put in front of everything except login and register:

```js
// middleware/requireLogin.js
export default function requireLogin(req, res, next) {
  if (req.session?.userid) return next();
  res.redirect("/login");
}
```

---

## 6. Design plan: Red Leaves + my store

The PDF says I **must use a template from the zip**, so the Red Leaves structure has
to stay recognizable. I'm restyling it, not replacing it.

**Keep from Red Leaves:**
- `#header` with the `#buttons` nav bar
- `#logo` (rename "BMCC ELECTRONICS" to my store's name, with a new slogan)
- the image slider (`#slider`, the nivo slider), filled with my own banner images
- the `#content` two-column layout (`#left` and `#right`)
- `#footer`, **including the "Designed by Free Web Templates" credit**. The
  template's Creative Commons license requires it ("Do not remove").

**Bring in from my Computer Parts Store:**
- My background image `Computer_website_background.jpg`, darkened with a dark
  overlay, replacing the template's `bg.jpg` and `main.jpg`.
- My colors: the blue nav `#2649c6`, red buttons with a dark-red hover, and white
  text on dark.
- Product cards from `product_styles.css`, in a grid on `products.ejs`.
- My product photos (power supplies, graphics cards, water coolers, motherboards,
  CPUs, cases).
- The cart table layout from `cart.js`: image | name | qty | price | subtotal | remove.

**Freshening the old look:**
- The template is fixed at 1018px wide. Add
  `max-width: 1018px; width: 100%;` and small-screen rules so it works on phones.
- Use a modern font (for example Google Fonts "Inter" or "Rajdhani" for a techy
  feel), with more spacing and rounded corners on cards and buttons.
- Show the cart count and **Logout** in the nav when logged in, using a `header.ejs`
  partial that gets `userid` and `cartCount`.

---

## 6B. Reuse my existing code (don't redesign it)

My old project already has working product boxes, a cart table and a navbar.
**Convert them; don't rebuild them.** Keep my class names so my CSS keeps working:
`card`, `container`, `center`, `button1`, `button2`, `greyText`, `content-box`,
`product-container`, `nav-button`, `active`.

### ⭐ Use my Xenoblade card for products (better than my old store card)

From my Code Path project `xenoblade1_Locations`:
`client/src/components/Event.jsx` and `client/src/css/Event.css`. It's a more
modern card than the old store's: a dark card with rounded corners, an image on
top, a small uppercase label, a title, a description, a footer line, and a
responsive grid. **Keep the same class names** and copy `Event.css` into
`public/css/styles.css`.

It's a React component, and this project is EJS, so convert the JSX to EJS:
`className` becomes `class`, and `{value}` becomes `<%= value %>`.

```ejs
<%# views/partials/productCard.ejs: my Xenoblade card, used for products %>
<article class="event-information">
  <a href="/solopage/<%= p.code %>">
    <img class="event-image" src="/images/<%= p.image %>" alt="<%= p.name %>" loading="lazy">
  </a>
  <div class="event-content">
    <p class="event-location"><%= p.category || "Computer Parts" %></p>  <%# small uppercase label %>
    <h3><a href="/solopage/<%= p.code %>"><%= p.name %></a></h3>
    <p class="event-description">
      <%= p.description.length > 120 ? p.description.slice(0, 120) + "..." : p.description %>
    </p>
    <%- include("dealCountdown", { p }) %>                              <%# only shows if this item has a deal, see 6D %>
    <p class="event-date">$<%= p.price.toFixed(2) %></p>                 <%# the footer line now shows the price %>
    <form method="POST" action="/cart/add/<%= p.code %>">
      <button class="button1 add-cart" type="submit">Add to Cart</button>
    </form>
  </div>
</article>
```

```ejs
<%# products.ejs: Xenoblade's grid class %>
<section class="events-grid">
  <% products.forEach((p) => { %><%- include("partials/productCard", { p }) %><% }) %>
</section>
```

From Event.css, keep `.events-grid`, `.event-information`, `.event-image`,
`.event-content`, `.event-location`, `.event-date` and the phone `@media` rule.
Change the dark card color `#122530` and border `#46616f` to fit the Red Leaves +
store colors if needed. Keep my old store's `.button1` style for the Add to Cart
button.

### Backup: my old store's product box → `views/partials/productCard.ejs`

(Use this only if the Xenoblade card doesn't fit the layout.)

Old (`js/products1.js`, built with a JavaScript `for` loop and `innerHTML`):
```js
divs_container += `
  <div class="card">
    <h4 class="center"><b>${products1[i].product_name}</b></h4>
    <img src="images/${products1[i].img}" alt="${products1[i].product_name}">
    <div class="container">
      <p>${products1[i].desc}<br><br> Price: $${products1[i].old_price} ... </p>
      <input class="button1 add-cart" type="button" value="Add to Cart" data-id="..." data-name="..." data-price="..." data-image="...">
    </div>
  </div>`;
```

New (EJS: the same HTML and classes, with `${}` turned into `<%= %>`):
```ejs
<div class="card">
  <a href="/solopage/<%= p.code %>">
    <h4 class="center"><b><%= p.name %></b></h4>
    <img src="/images/<%= p.image %>" alt="<%= p.name %>">
  </a>
  <div class="container">
    <p><%= p.description.length > 120 ? p.description.slice(0, 120) + "..." : p.description %></p>
    <p>Price: $<%= p.price.toFixed(2) %></p>
    <form method="POST" action="/cart/add/<%= p.code %>">
      <input class="button1 add-cart" type="submit" value="Add to Cart">
    </form>
  </div>
</div>
```

`products.ejs` loops over it:
```ejs
<div class="product-container">
  <% products.forEach((p) => { %>
    <%- include("partials/productCard", { p }) %>
  <% }) %>
</div>
```

What changes and why:
- **Add to Cart becomes a POST form.** Delete the old `addToCart()` function, the
  `data-*` attributes and all `localStorage` code: the cart now lives in MongoDB.
- **The name and image link to the solopage**, which the PDF requires.
- **The card shows a short description** (first 120 characters). The solopage shows
  the full paragraph.
- `<%= %>` escapes text automatically, so it's safer than `innerHTML`.

### My 52 products → `catalog.json`

Reuse all the products in `js/products1.js` to `js/products4.js` (13 each). Map
the fields:

| My old field | `catalog.json` field |
|---|---|
| `id: 1` | `"code": "1"` (as text) |
| `product_name` | `"name"` |
| `desc` | `"description"` |
| `old_price` | `"price"` |
| `img` | `"image"` |
| *(none)* | `"quantity"`: stock, e.g. `10` |
| *(optional)* | `"category"`: e.g. `"power-supply"`, `"gpu"`, `"case"` |

- **Fix my old bug:** the old cards show `old_price` as the real price and cross out
  `price` as "Old Price", so the names are swapped. Use the price I actually charge
  as `"price"`.
- The required schema has no old-price field, so drop the crossed-out price, unless
  the professor OKs an extra field.
- Have the AI **generate `catalog.json` with a script from my 4 JS files** instead of
  retyping it (carpal tunnel).
- Move my images from the old `images/` folder to `public/images/`. My `.webp`,
  `.avif` and `.jpeg` files all work.

### My 4 product pages → one `products.ejs`

`products1.html` to `products4.html` become **one** page, because the items come
from the database now. Optional: keep my categories with
`/products?category=gpu` and only allow category names from a fixed list.

### My cart table → `cart.ejs`

Keep my table design from `js/cart.js`: image | name | qty | price | subtotal |
remove. Change these parts:
- The quantity becomes `<input type="number" min="0" max="99">` with an
  **Update** button (a form posting to `/cart/update/:code`).
- **Remove** keeps my `button2` style, as a form posting to `/cart/delete/:code`.
- The subtotal is `price × quantity`, and the **grand total** comes from
  `ShoppingCart.getTotal()`.
- Add a **Place Order** link to `/thankyou`.

### Layout fixes for my cards

My cards use `width: 20%` and `gap: 70px`, which wraps badly. Switch to a grid:
```css
.product-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 28px;
  padding: 40px;
  max-width: 1018px;      /* matches the Red Leaves page width */
  margin: 0 auto;
}
.card { width: auto; border-radius: 10px; overflow: hidden; }
.card img { height: 220px; object-fit: cover; }
```

Also:
- Replace the `<div>&nbsp;</div>` spacers with CSS `margin`.
- Merge my 4 CSS files (`index_styles`, `product_styles`, `about_styles`,
  `contact_styles`) and the template's `styles.css` into one
  `public/css/styles.css`.

---

## 6C. Navigation bar layout

**Today:** my nav is a JavaScript array in `js/links.js`. `init_linked()` checks the
file name in the URL and gives the current page's link the `nav-button active`
class. Red Leaves has its own nav (`#buttons` with `.but` links, `.but_razd`
separators, and image backgrounds `buttons.png` and `but_hover.gif`).

**New:** one EJS partial, `views/partials/header.ejs`, used on every page. It
combines both:
- the **Red Leaves structure**: `#header`, `#buttons`, `#logo`
- **my styling**: my blue `#2649c6` bar, my red `.nav-button` buttons with the
  dark-red hover, and my green `.active` highlight for the current page
- **login-aware links**: when logged in, the cart (with an item count) and Logout;
  when logged out, only Login and Register

```ejs
<%# views/partials/header.ejs: each route passes `active`, `userid`, `cartCount` %>
<div id="header">
  <div id="logo">
    <b><a href="/products">JB COMPUTER PARTS</a></b>   <%# my store name, not "BMCC ELECTRONICS" %>
    <h2><small>Build it. Upgrade it. Game on.</small></h2>
  </div>
  <nav id="buttons">
    <% const links = userid
      ? [["index", "/", "Home"], ["products", "/products", "Products"],
         ["about", "/about", "About Us"], ["contact", "/contact", "Contact"],
         ["cart", "/cart", `<i class="fa fa-shopping-cart"></i> Cart (${cartCount})`]]
      : [["login", "/login", "Login"], ["register", "/register", "Register"]]; %>
    <% links.forEach(([key, href, label]) => { %>
      <a class="nav-button <%= active === key ? "active" : "" %>" href="<%= href %>"><%- label %></a>
    <% }) %>
    <% if (userid) { %>
      <span class="nav-user">Hi, <%= userid %></span>
      <a class="nav-button" href="/logout">Logout</a>
    <% } %>
  </nav>
</div>
```

How it replaces my old JavaScript:
- **The active link:** my old `init_linked()` read `window.location.pathname`.
  Now each route tells the page which link is active:
  `res.render("products", { active: "products", ... })`.
- **`userid` and `cartCount`** are passed to every page by one small piece of
  middleware, so routes don't have to repeat it:
  ```js
  // Put this AFTER app.use(express.static("public")) and the session setup,
  // so it doesn't run for every image and CSS file.
  app.use(async (req, res, next) => {
    res.locals.userid = req.session.userid || null;
    res.locals.cartCount = req.session.userid
      ? (await Cart.find({ userid: req.session.userid })).reduce((n, i) => n + i.quantity, 0)
      : 0;
    res.locals.active = "";
    next();
  });
  ```
- `<%- label %>` (unescaped) is OK **only** because the labels are my own fixed text
  (the cart icon HTML). Never use `<%-` for anything a user typed. The username uses
  `<%= %>`.
- Delete `js/links.js` and the `id="javascript_links"` divs.

**Nav CSS (Red Leaves width + my colors):**
```css
#header { max-width: 1018px; margin: 0 auto; }
#buttons {
  background: #2649c6c9;            /* my blue bar instead of buttons.png */
  width: auto; height: auto; float: none;
  display: flex; flex-wrap: wrap; align-items: center; gap: 6px;
  padding: 8px 12px; border-radius: 8px;
}
#buttons .nav-button { float: none; width: auto; }   /* undo the template's fixed 118px .but width */
#buttons .nav-button.active { background-color: #04AA6D; }
.nav-user { color: #fff; margin-left: auto; font-size: 14px; }
@media (max-width: 700px) { #buttons { justify-content: center; } .nav-user { margin-left: 0; } }
```

---

## 6D. ⭐ Deal countdown timers (reuse my finished Xenoblade countdown)

My `xenoblade1_Locations/client/src/components/Countdown.jsx` already works: it
counts down to a date as "2d 5h 13m 9s" and shows a message when the time has
passed. Its CSS is already in `Event.css` (`.countdown`, `.countdown-past`, and the
greyed-out `.past` card). **Reuse it as "Deal ends in ..." on products.**

**Where the deal end date comes from.** The required catalog schema has no deal
field, so pick one of these:
- **Option A (no schema change):** a small `deals.json` file, like
  `{ "2": "2026-11-28T23:59:00", "5": "2026-12-01T12:00:00" }` (product code →
  end date). The route adds `p.dealEndsAt` before rendering.
- **Option B:** add a `dealEndsAt: Date` field to catalog, **only if the professor
  says extra fields are OK.**

**EJS partial (only shows if the item has a deal):**
```ejs
<%# views/partials/dealCountdown.ejs %>
<% if (p.dealEndsAt) { %>
  <p class="countdown" data-ends-at="<%= new Date(p.dealEndsAt).toISOString() %>">Deal ends soon</p>
<% } %>
```

**Browser script:** my React `Countdown` logic, rewritten as plain JavaScript
(EJS pages have no React). Put it in `public/js/countdown.js` and load it with
`<script src="/js/countdown.js" defer></script>` in the footer:
```js
// Same math as my Countdown.jsx getTimeLeft()
function getTimeLeft(endsAt) {
  const diff = new Date(endsAt).getTime() - Date.now();
  if (diff <= 0) return null;
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function updateCountdowns() {
  document.querySelectorAll(".countdown[data-ends-at]").forEach((el) => {
    const t = getTimeLeft(el.dataset.endsAt);
    if (!t) {
      el.textContent = "This deal has ended.";
      el.classList.add("countdown-past");
      el.closest(".event-information")?.classList.add("past"); // greys out the card, like past events
      return;
    }
    el.textContent = `Deal ends in ${t.days}d ${t.hours}h ${t.minutes}m ${t.seconds}s`;
  });
}

updateCountdowns();                    // run once right away
setInterval(updateCountdowns, 1000);   // then every second, like my useEffect + setInterval
```

**Note:** the countdown is only for **display**. If a sale price should stop when
the deal ends, the **server** must check the date when adding to the cart, because a
visitor can change their computer's clock.

---

**Footer:** `views/partials/footer.ejs` keeps the Red Leaves `#footer` with the
required "Designed by Free Web Templates" credit, plus my store name and the group
member names.

---

## 7. `catalog.json` and `seed.js`

At least 4 items (use 5 or more, since the solopage needs 5). Each description must
be at least 5 words. The images are already in my old project's `images/` folder.

```json
[
  { "code": "1", "name": "1200W Power Supply", "description": "Fully modular 80 Plus Gold power supply for high-end builds.", "price": 299.99, "quantity": 10, "image": "1200W_Power_Supply.webp" },
  { "code": "2", "name": "5080 Graphics Card", "description": "Next-generation graphics card for smooth 4K gaming performance.", "price": 999.99, "quantity": 5, "image": "5080_Graphics_Card.webp" },
  { "code": "3", "name": "Asus Strix Motherboard", "description": "Feature-packed gaming motherboard with WiFi and RGB lighting.", "price": 289.99, "quantity": 8, "image": "Asus_Strix_motherboard.webp" },
  { "code": "4", "name": "Hydro Water Cooler", "description": "Quiet liquid cooler that keeps your processor running cool.", "price": 129.99, "quantity": 12, "image": "Hydro_water_cooler.webp" },
  { "code": "5", "name": "Prism Midtower Case", "description": "Tempered glass midtower case with excellent airflow and space.", "price": 109.99, "quantity": 7, "image": "Prism_Midtower.jpg" }
]
```

```js
// server/scripts/seed.js: run `npm run seed` from server/.
// Only resets the catalog collection; never run automatically on startup.
import "dotenv/config";
import fs from "node:fs";
import mongoose from "mongoose";
import Catalog from "../models/Catalog.js";

await mongoose.connect(process.env.MONGODB_URI);
const items = JSON.parse(fs.readFileSync(new URL("../data/catalog.json", import.meta.url)));
await Catalog.deleteMany({});
await Catalog.insertMany(items);
console.log(`Loaded ${items.length} catalog items.`);
await mongoose.disconnect();
```

---

## 8. Good habits carried over from REV (small effort, real value)

- Hash passwords and **regenerate the session on login** (this stops session
  fixation).
- Put `SESSION_SECRET` and `MONGODB_URI` in `.env`, and `.env` in `.gitignore`.
- Cookie settings: `httpOnly: true`, `sameSite: "lax"`.
- Use **POST forms** (not GET links) for add, update and delete in the cart, so a
  link alone can't change someone's cart.
- Check the quantity is a whole number from 0 to 99, with a regex on the form text
  before `Number()`.
- In EJS, show user data with **`<%= %>`**, which escapes it. Avoid `<%- %>` for
  anything users typed.
- **Prices come from the catalog**, never from the form.
- Cart queries always include `userid` from the session, so one user can never see
  or change another user's cart.

---

## 8B. ⭐ Tests to focus on (SUPER IMPORTANT, do these before submitting)

Login here is much simpler than REV: no CSRF tokens, no 6-digit codes. It's
register, log in, log out, and one `requireLogin` middleware. So you only need
**about 15 checks, not 790.** Do them by hand in the browser, or have the AI
write a small `node:test` file. Either is fine.

**🔴 Most important (the PDF grades session validation): tests 1, 2, 11, 12.**

| # | Test | Expected result | ✅ |
|---|---|---|---|
| **1** 🔴 | Open `/products` **without** logging in | sent to `/login` | [ ] |
| **2** 🔴 | Same for `/cart`, `/solopage/1`, `/about`, `/contact`, `/thankyou`, `/` | all sent to `/login` | [ ] |
| 3 | Register a new user | saved in the **login** collection; the password is a **hash**, not plain text (check in MongoDB) | [ ] |
| 4 | Register the **same userid** again | error message, no second user | [ ] |
| 5 | Log in with the **wrong password** | error, stays on login | [ ] |
| 6 | Log in with the right password | goes to `/products` (or index) | [ ] |
| 7 | Click **Add to Cart** on one item **twice** | cart shows **quantity 2** (one row, not two) | [ ] |
| 8 | Change a quantity on the cart page | the **subtotal** and **grand total** update correctly | [ ] |
| 9 | Delete an item from the cart | gone from the page **and** from the **cart** collection | [ ] |
| 10 | Place Order → thank-you page | "Thank you for your order" plus Continue Shopping; **all of that user's cart rows are deleted** in MongoDB | [ ] |
| **11** 🔴 | Log out, then press the browser **Back** button and refresh | still blocked, sent to `/login` | [ ] |
| **12** 🔴 | Log in as **two different users** (use a private window for the second) and add different items | each user sees **only their own** cart | [ ] |
| 13 | Open `/solopage/9999` (a code that doesn't exist) | a friendly "not found" page, not a crash | [ ] |
| 14 | Run `npm run seed` from `server/` **twice** | the catalog still has the same items, no duplicates | [ ] |
| 15 | Deal countdown | counts down every second; an expired deal shows "This deal has ended" and the card greys out | [ ] |

**Also check before zipping:**
- [ ] Every product page and solopage loads its data **from MongoDB**, not hard-coded HTML.
- [ ] `products.ejs` links to each solopage and to the cart.
- [ ] The about page shows the **full names of all group members**.
- [ ] **No** Sony, LG, Toshiba or Dante TV items anywhere (−20 points).
- [ ] All template text and images replaced: no "Lorem ipsum", no "BMCC ELECTRONICS".
- [ ] The footer still has the Red Leaves "Designed by Free Web Templates" credit.
- [ ] `catalog.json` is **inside the zip**. Unzip it into an empty folder, run
      `cd server`, `npm install`, `npm run seed`, `npm start`, and click through tests 1–15 once
      more.
- [ ] `node_modules` and `.env` are **not** in the zip. Add a short README that
      says to create `.env` with `MONGODB_URI` and `SESSION_SECRET`.

---

## 9. Three-week schedule

| Week | Goal |
|---|---|
| **Week 1** | Project setup, models, `seed.js` and `catalog.json`, Login class, register, login and logout, session check. Convert the template pages to EJS with header and footer partials. |
| **Week 2** | `products.ejs` and `solopage.ejs` from the database. ShoppingCart class, the cart page (change quantity, delete, subtotals, grand total), thank-you page empties the cart. |
| **Week 3** | Styling mix (Red Leaves + my store), the about page with all member names, contact form, phone layout, **run all 15 tests in section 8B**, zip with `catalog.json`. |

---

## 10. Prompt for a new Claude chat

> I'm Jah, a CIS student at BMCC. I need help building my **CIS485 project**: a
> **Node.js + Express + EJS + MongoDB (Mongoose)** online computer-parts store with
> login, registration, session validation, and a web shopping cart. It's an upgrade
> of my older HTML/CSS/JS "Online Computer Parts Store" (localStorage cart). I'll
> attach: the assignment PDF, my old store project, the required "Red Leaves"
> template, and this plan file (now `CIS485-1-original-plan.md`).
>
> Please follow the plan file: its grading checklist, the required schemas (with
> collection names `login`, `catalog`, `cart`), the required `ShoppingCart` and
> `Login` classes with every method used for all database access, the routes table,
> and the design plan.
>
> Design: keep the Red Leaves structure (header nav, logo, slider, two-column
> content, the footer with its required credit), restyled with my store's colors,
> background, product cards and cart table. Use **EJS only** (no React): the PDF
> only asks for EJS.
>
> **Reuse my existing code; don't redesign it** (sections 6B, 6C and 6D of the plan):
> - Use my **Xenoblade card** (`xenoblade1_Locations/client/src/components/Event.jsx`
>   + `css/Event.css`) as `views/partials/productCard.ejs`, keeping its class names.
>   Convert JSX to EJS; no React.
> - Reuse my **Xenoblade `Countdown.jsx`** as a plain-JavaScript deal countdown
>   (`public/js/countdown.js` + `dealCountdown.ejs`), with deal dates from
>   `deals.json` unless the professor allows an extra catalog field.
> - Generate `catalog.json` **with a script** from my 52 products in
>   `products1.js` to `products4.js`, using `old_price` as the real `price`.
> - Turn my cart table from `cart.js` into `cart.ejs`, with forms for update and
>   delete.
> - Turn my `links.js` navbar into `views/partials/header.ejs`, merged with the Red
>   Leaves `#buttons` nav: active link, cart count, and Logout when logged in.
>
> How I like to work:
> - I know JavaScript, Node, React, SQL and Python. My OOP background is **Java**,
>   not JavaScript, so compare JavaScript classes to Java when explaining them
>   (section 3B of the plan).
> - I have carpal tunnel, so give copy-paste blocks and small precise edits instead
>   of long retyping.
> - Explain each piece in plain English. I want to understand it, not vibe code.
>
> **Security: follow section 0C exactly.** Argon2 hashing + sessions + `requireLogin` only. Do NOT add CSRF, 2FA, rate limiters, helmet or other REV-style security. This is a class project.
>
> Testing: the 15 tests in **section 8B** are the must-pass list, especially the
> session-validation tests 1, 2, 11 and 12. Remind me to run them after each feature.
>
> Let's start with Week 1: project setup, models, `seed.js`, and the Login class with
> the register, login and logout routes.

---

## 11. Initial startup checklist

This is the setup reference to follow before coding the store features. It uses
the project design in section 4 and the existing scope in section 0C. No extra
security packages or REV features are added. These are instructions and starter
snippets; they have not been installed or run in a new project folder.

### 1. Create the project folders

Run this from the parent directory where you want to keep the project. The name
`cis485-store` is a suggestion. If you already created or cloned the project,
enter its directory and skip `mkdir cis485-store`.

```bash
mkdir cis485-store
cd cis485-store

mkdir -p client/views/partials
mkdir -p client/public/{css,js,images,lib}
mkdir -p server/{config,models,classes,controllers,routes,middleware,data,scripts}

touch .gitignore README.md

cd server
npm init -y
```

Only `server/` gets a package.json. No npm initialization in `client/`, and no
React, Vite, or separate frontend development server.

### 2. Install the packages

From `server/`:

```bash
npm install express ejs mongoose dotenv express-session connect-mongo argon2
```

| Package | What it does |
|---|---|
| express | Handles routes, forms, and responses |
| ejs | Builds HTML pages with values supplied by Express |
| mongoose | Defines schemas and queries MongoDB |
| dotenv | Loads environment variables from `.env` |
| express-session | Manages login sessions |
| connect-mongo | Stores sessions in MongoDB |
| argon2 | Hashes passwords and checks them during login |

The session packages are installed now and wired in when we build login.
Use a supported Node LTS version compatible with the installed packages. Check
your installed version with `node -v`.

### 3. Set the package scripts

Still inside `server/`:

```bash
npm pkg set type=module
npm pkg set main=server.js
npm pkg set 'scripts.start=node server.js'
npm pkg set 'scripts.dev=node --watch server.js'
npm pkg set 'scripts.seed=node scripts/seed.js'
npm pkg delete scripts.test
```

The scripts section should now be:

```json
"scripts": {
  "start": "node server.js",
  "dev": "node --watch server.js",
  "seed": "node scripts/seed.js"
}
```

- `type: "module"` lets us use `import` and `export`.
- `npm run dev` uses Node's built-in watch mode instead of nodemon.
- `npm start` starts the server normally.
- `npm run seed` loads the catalog after the models and seed script are created.
- Seeding is deliberately separate from starting the website.
- The initial npm test placeholder is removed; add a real test script when
  there are tests to run.

### 4. Add the root .gitignore

Put this in `cis485-store/.gitignore`:

```gitignore
node_modules/

.env
.env.*
!.env.example

*.log
coverage/
.DS_Store
```

Keep `package-lock.json` in the repository. The ignore rules also cover files
and node_modules folders nested inside `server/`.

### 5. Prepare the environment file

Create `server/.env.example` containing placeholders only:

```dotenv
PORT=3003
NODE_ENV=development
MONGODB_URI=
SESSION_SECRET=
```

From `server/`, make the private copy:

```bash
cp .env.example .env
```

Fill in `server/.env` locally:

- Port `3003` is a suggested available port, not a requirement.
- Put the MongoDB connection URI in `MONGODB_URI`. Select a separate database
  name for the store so its collections stay separate from REV.
- Generate a fresh `SESSION_SECRET` with the following command and paste the
  output into your private `.env`. Do not commit or share it.

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Leave `.env.example` blank. SESSION_SECRET is prepared now for the later
session setup; the initial startup files below do not use it yet.

### 6. Create server/config/database.js

```js
import mongoose from "mongoose";

export async function connectDatabase() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is missing.");
  }

  await mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10000,
  });

  await mongoose.connection.db.command({ ping: 1 });

  console.log("✅ MongoDB connected and ping succeeded.");
}
```

This connects to MongoDB and confirms it responds. It does not create models,
seed the catalog, or reset existing collections.

### 7. Create server/app.js

```js
import express from "express";
import { fileURLToPath } from "node:url";

const app = express();

// Resolve folders relative to this file.
const viewsPath = fileURLToPath(
  new URL("../client/views/", import.meta.url),
);

const publicPath = fileURLToPath(
  new URL("../client/public/", import.meta.url),
);

app.set("view engine", "ejs");
app.set("views", viewsPath);

// Browser assets only: CSS, browser JS, images, template libraries.
app.use(express.static(publicPath));

// Read ordinary HTML form submissions through req.body.
app.use(express.urlencoded({ extended: false }));

// Temporary setup route; replace with the store routes later.
app.get("/", (req, res) => {
  res.render("index", {
    title: "Computer Parts Store",
  });
});

export default app;
```

`app.js` configures Express. Later this file connects sessions and route files.
Only `client/public/` is served directly. EJS templates are rendered with
`res.render()` instead of being exposed as static files. Because the pages and
forms use this same Express server, this setup needs no Vite proxy or CORS package.

### 8. Create server/server.js

```js
import "dotenv/config";
import app from "./app.js";
import { connectDatabase } from "./config/database.js";

const port = Number(process.env.PORT || 3003);

try {
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("Invalid port.");
  }

  await connectDatabase();

  const server = app.listen(port, () => {
    console.log(`✅ Store running at http://localhost:${port}`);
  });

  server.on("error", (error) => {
    console.error("Server failed to listen:", error.code);
    process.exit(1);
  });
} catch {
  console.error(
    "Startup failed. Check your port, MongoDB URI, and Atlas network access.",
  );

  process.exit(1);
}
```

`server.js` loads the environment, connects to MongoDB, and starts listening only
after the connection succeeds. Keep running npm commands from `server/` so
dotenv finds the correct `.env` file.

### 9. Create client/views/index.ejs

```ejs
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title><%= title %></title>
  </head>

  <body>
    <main>
      <h1><%= title %></h1>
      <p>Express and EJS are working.</p>
    </main>
  </body>
</html>
```

`<%= title %>` displays the value passed by Express. This temporary page checks
rendering before we apply the Red Leaves design. Only index.ejs is needed for
this checkpoint; create the other templates when building their features.

### 10. Run the startup check

From `server/`:

```bash
npm run dev
```

Open [http://localhost:3003/](http://localhost:3003/) if using the suggested port.

- [ ] Terminal reports MongoDB connected and ping succeeded.
- [ ] Terminal displays the website address.
- [ ] Browser shows "Express and EJS are working."
- [ ] Changing index.ejs and refreshing shows the new text.
- [ ] `.env` and node_modules are ignored by Git.
- [ ] package.json and package-lock.json are retained.

If the folder is already a Git repository, run from `server/`:

```bash
git check-ignore .env node_modules/
git status --short
```

Stop the server with **Control+C**. Passing this checkpoint confirms startup,
MongoDB connectivity, and EJS rendering. Authentication, sessions, database writes,
and cart behavior are tested after those features exist. The temporary `/` route
must be replaced or protected when implementing the assignment's login rules.

### 11. What to build after startup

1. The three required models: Login, Catalog, and Cart.
2. `server/data/catalog.json` from the existing products, then
   `server/scripts/seed.js`; run it explicitly with `npm run seed`.
3. The Login class, registration, and Argon2 password checking.
4. MongoDB-backed sessions, logout, and requireLogin middleware.
5. Catalog-backed products and solopages using the reusable template/card design.
6. The ShoppingCart class, quantities, removal, subtotals, and grand total.
7. Order completion, about/contact pages, visual styling, and submission checks.

The existing section 6 remains the design reference. Preserve the required
template structure and credit, reuse the existing store assets and Xenoblade
card styling, and add the optional countdown after the required store works.
