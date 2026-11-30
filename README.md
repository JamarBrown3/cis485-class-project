# JB Computer Parts — CIS485 Store Project

An online computer-parts store built with **Node.js, Express, EJS and MongoDB
(Mongoose)**. Users register, log in, browse 48 products, search and filter them,
open a details page for any product, and keep a shopping cart that is saved in the
database instead of the browser.

**Jamar (Jah) Brown** · CIS485 · Borough of Manhattan Community College · Fall 2026

---

> **Note for the professor: how this project is organized**
>
> The class examples keep everything in one `main.js`. I refactored the project
> into a full-stack layout with a separate `client/` and `server/`, following the
> web development notes I keep on GitHub:
> **[JamarBrown3/Web_Development_Notes](https://github.com/JamarBrown3/Web_Development_Notes)**.
>
> The layout comes from `setup_page.html`, in the section
> **Project Folder Layouts → "Separate client and server packages"**
> ([setup_page.html, line 127](https://github.com/JamarBrown3/Web_Development_Notes/blob/main/setup_page.html#L127)). The section
> **Setup Node And Express → "What the server folder should look like"**
> ([line 239](https://github.com/JamarBrown3/Web_Development_Notes/blob/main/setup_page.html#L239)) explains what each server folder is for.
> (Open `setup_page.html` from a clone of the repo to see it as a web page.)
>
> In short:
>
> - `client/` holds what the browser gets: the EJS pages (`views/`) and the
>   CSS, JavaScript and images (`public/`).
> - `server/` holds the Node app: `server.js` starts it, `app.js` sets up Express,
>   and the work is split into `config/`, `models/`, `classes/`, `controllers/`,
>   `routes/` and `middleware/`.
>
> The required `Login` and `ShoppingCart` classes are in `server/classes/`.
> Section 3 has the full folder map.
>
> **To run it you only need MongoDB running on your computer.** No Atlas account
> and no `.env` file are needed. See section 1.

---

## Contents

1. [How to run it](#1-how-to-run-it)
2. [What the site does](#2-what-the-site-does)
3. [How it's built](#3-how-its-built)
4. [How I got it done](#4-how-i-got-it-done)
5. [Testing](#5-testing)
6. [What's left](#6-whats-left)
7. [Credits](#7-credits)

---

## 1. How to run it

You need **Node.js 20 or newer** and **MongoDB running on your computer**
(no Atlas account needed). On a Mac with Homebrew:

```bash
brew services start mongodb-community
```

You can run these commands from the top project folder or from the `server/`
folder; both work. The top folder's `package.json` passes each command to `server/`.
You can also run `server/server.js` directly, for example with the VS Code debugger,
from any folder.

**Shortcut:** with MongoDB running, you can skip `npm install` and `npm run seed`.
When `server.js` starts, it checks whether the packages are installed. If they
aren't (a fresh copy), it runs `npm install` once; if they are, it skips the
install. Then, if the `catalog` collection is empty, it loads the 48 products
from `catalog.json`. So pressing Run on `server.js` works right after unzipping.

```bash
npm install
cp server/.env.example server/.env   # optional (run from the top folder), see "Do I need a .env file?" below
npm run check-db            # optional: confirms the database connection works
npm run seed                # loads the 48 products from data/catalog.json
npm start                   # or: npm run dev (restarts when a file changes)
```

Then open **http://localhost:3000** (or whatever `PORT` is set to in `.env`) and
register an account.

### Viewing the data in MongoDB Compass

1. Open MongoDB Compass and connect to `mongodb://localhost:27017` (the default
   connection Compass offers; no username or password).
2. Open the **`class_project`** database. It appears after `npm run seed`.
3. The collections from the PDF are:
   - `catalog`: the 48 products from `catalog.json`.
   - `login`: one document per registered user. The password is an Argon2 hash, not plain text.
   - `cart`: one document per item in a user's cart. Click the refresh button in
     Compass after adding items in the store.

   There is also a `sessions` collection. It holds the login sessions that
   express-session saves.

### Do I need a `.env` file?

No. Without one, the project uses `mongodb://127.0.0.1:27017`, the database
`class_project`, and port `3000`.

`SESSION_SECRET` is the private key that signs the login cookie, so it is
never shared or committed. If `.env` doesn't have one, the server makes one the
first time it starts and saves it in `server/.session-secret`. After that every
start uses the same key, so **accounts and logins both survive a restart**.
(Accounts are in the database and are never deleted by a restart either way.)
To use your own key instead, put it in `server/.env`:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

### `.env` keys

| Key               | What it is                                                                                    |
| ----------------- | --------------------------------------------------------------------------------------------- |
| `PORT`            | Port the server listens on (default `3000`)                                                   |
| `NODE_ENV`        | `development` while working                                                                   |
| `MONGODB_URI`     | MongoDB server address (default `mongodb://127.0.0.1:27017`, this computer)                   |
| `MONGODB_DB_NAME` | Database name (default `class_project`); `npm run seed` creates it                            |
| `SESSION_SECRET`  | Long random string that signs the login cookie (optional; made for you if missing)            |

`.env` is never committed or zipped. `.env.example` shows the keys with no real
values.

### npm scripts

| Script             | What it does                                                                           |
| ------------------ | -------------------------------------------------------------------------------------- |
| `npm start`        | Connects to MongoDB, then starts the server                                            |
| `npm run dev`      | Same, but restarts automatically when a file changes                                   |
| `npm run check-db` | Connects and pings the database, then exits                                            |
| `npm run seed`     | Clears the `catalog` collection and reloads it from `catalog.json` (safe to run again) |

---

## 2. What the site does

| Page         | URL               | What's on it                                                                                                                             |
| ------------ | ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Login        | `/login`          | Username + password. Wrong details show an error message.                                                                                |
| Register     | `/register`       | First name, last name, username, password + confirm. Duplicate usernames are rejected. Passwords are hashed with argon2.                 |
| Products     | `/products`       | Image slider (3 slides: PC cases, graphics cards, then parts and more; it also slides on smaller screens, with Pause/Play and a button to pick each slide), all 48 products as cards, **search bar**, **category filter**, **holiday sale** (marked-down prices and a countdown to January 1st), cart summary.                    |
| Product page | `/solopage/:code` | One product's full details and an Add to Cart button. Add to Cart (here and on the products page) adds the item without reloading, so the page doesn't jump to the top; the cart count updates right away. An unknown code shows the 404 page.                                                |
| Cart         | `/cart`           | Every item with quantity, line price and total. Change a quantity, remove an item, or check out.                                         |
| Thank you    | `/thankyou`       | Checkout confirmation. Empties the cart in the database.                                                                                 |
| About        | `/about`          | Project member (my full name) and team cards.                                                                                            |
| Contact      | `/contact`        | Contact form (reads the fields and shows a thank-you message; it doesn't send email, which the assignment allows) and store information. |
| 404          | anything else     | "Page not found" page.                                                                                                                   |

Every page except login and register requires being logged in; logged-out visitors
are sent to `/login`. The header shows a live cart count on every page.

### Extra features (beyond the assignment)

- **Sticky header:** the nav bar and logo stay at the top of the window while
  you scroll, so the cart count and links are always in reach.
- **Add to Cart without a page reload:** the item is added in the background,
  so the page stays where it is, the cart count updates and the button shows
  "✓ Added" (`js/addToCart.js`). On the cart page, Update and Remove work the same
  way (`js/cart.js`): totals and the cart count change in place. Without
  JavaScript all of these still work as normal forms.
- **Slider controls:** Pause/Play and a button for each slide (PC cases,
  graphics cards, parts & more). The slider also works on smaller screens.
- **Search bar:** filters the product cards by name as you type and shows
  "Showing X of 48 products."
- **Category filter:** dropdown built from the products' categories (Graphics Card,
  CPU, Motherboard, Power Supply, Cooling, PC Case, CMOS Battery). Works together
  with the search.
- **Holiday sale:** 10 of the 48 products are 10–30% off until **January 1st at
  midnight**. Sale items have a red **SALE -20%** badge and show the old price
  crossed out with the `<s>` (strike-through) tag next to the sale price, on the
  products page and the product page. The cart charges the sale price. A live
  days/hours/minutes/seconds countdown on the products page counts down to the
  end. After January 1st every product goes back to full price on its own.
  - The sale items are picked "randomly" in `server/config/sale.js`: each
    product code is hashed, and the hash decides whether it's on sale and by
    how much. Because the hash always gives the same answer, the same items
    stay on sale after a restart, and the price on the page always matches the
    price in the cart. Changing `SALE_NAME` picks a new random set.
  - The `catalog` schema didn't change: sale prices are worked out from the
    normal `price`, so the schemas still match the PDF exactly.
- **Sticky footer:** stays at the bottom of the window on short pages.

---

## 3. How it's built

### Stack

| Part             | Package                                                          |
| ---------------- | ---------------------------------------------------------------- |
| Server           | Express 5 (ES modules)                                           |
| Pages            | EJS 7 + `express-ejs-layouts` (one shared `layout.ejs`)          |
| Database         | MongoDB (local) through Mongoose 9                               |
| Login sessions   | `express-session` + `connect-mongo` (sessions stored in MongoDB) |
| Password hashing | `argon2`                                                         |
| Config           | `dotenv`                                                         |
| Look             | Red Leaves template (required) + my old store's CSS              |

### Folder layout

```
class_project/
├── README.md
├── package.json                    lets npm install / npm start / npm run dev work from this top folder
├── classproject_instructions/      Plan 1 (original plan) and Plan 2 (final plan + build record)
├── client/
│   ├── views/                      EJS pages
│   │   ├── layout.ejs              shared page frame (head, header, footer)
│   │   ├── partials/               header.ejs, footer.ejs, productCard.ejs
│   │   └── login, register, products, solopage, cart, thankyou, about, contact, notfound
│   └── public/
│       ├── css/                    styles.css, nivo-slider.css
│       ├── js/                     nav.js, products.js, slider.js, addToCart.js, cart.js, countdown.js, contact.js
│       ├── lib/                    jQuery + nivo slider (from Red Leaves)
│       └── images/                 product photos, banners, template images
└── server/
    ├── server.js                   start file: installs packages if missing, then runs start.js
    ├── start.js                    connects to MongoDB, loads the catalog if empty, starts Express
    ├── app.js                      middleware, routes, cart-count badge, 404
    ├── config/                     database.js, session.js, env.js, loadCatalog.js, sale.js (holiday sale)
    ├── models/                     Login.js, Catalog.js, Cart.js (Mongoose schemas)
    ├── classes/                    Login.js, ShoppingCart.js (the required classes)
    ├── controllers/                authController, shopController, cartController
    ├── routes/                     auth.js, shop.js, cart.js
    ├── middleware/                 requireLogin.js
    ├── data/catalog.json           the 48 products
    └── scripts/                    check-db.js, seed.js
```

### Why I organized it this way

I split the project by **job**: each folder does one thing, so I always knew
where a piece of code belonged, and a bug in one part didn't spread to the
others. Here's the reason behind each part of the tree, from the top down:

```
class_project/
│
├── client/  ── everything the BROWSER gets
│   │           Kept apart from server/ so page design and server code never mix.
│   │           I could restyle the store without touching the database code.
│   │
│   ├── views/  ── the EJS pages the server fills in with data
│   │   ├── layout.ejs  ── ONE shared frame (head, header, footer) for every page,
│   │   │                  so the Red Leaves look is written once, not 9 times
│   │   └── partials/   ── pieces used on more than one page. productCard.ejs is one
│   │                      card, reused for all 48 products in a loop
│   │
│   └── public/  ── files sent to the browser as they are (Express static)
│       ├── css/     ── the look
│       ├── js/      ── what happens in the browser (search, slider, Add to Cart)
│       ├── lib/     ── outside code from the template (jQuery, nivo slider),
│       │              kept separate from code I wrote
│       └── images/  ── photos the catalog and the pages point to
│
└── server/  ── everything that runs in NODE (the browser never sees it)
    │
    ├── server.js / start.js / app.js  ── start-up, in 3 small steps:
    │       server.js  installs packages if they're missing (so it runs right after unzipping)
    │       start.js   connects to MongoDB, then starts listening
    │       app.js     sets up Express: sessions, static files, routes, 404
    │
    ├── routes/       ── WHICH URL goes WHERE (the map, no logic)
    ├── middleware/   ── checks that run BEFORE a page: requireLogin blocks
    │                    every page except login/register (PDF section 05)
    ├── controllers/  ── WHAT happens for each URL (read the form, call a class,
    │                    pick a page to show)
    ├── classes/      ── the two classes the PDF requires (sections 06 and 07).
    │                    They're the ONLY code that touches the login and cart
    │                    collections, so every cart change goes through ShoppingCart
    ├── models/       ── the Mongoose schemas: the exact fields from PDF section 03
    ├── config/       ── settings in one place: database, sessions, .env, sale dates
    ├── data/         ── catalog.json, the product list (PDF section 08)
    └── scripts/      ── one-off commands: npm run seed, npm run check-db
```

**Each layer only talks to the one below it** (see the flow just below). For
example, a controller never reads the cart collection directly; it asks
`ShoppingCart`. That's how the project meets the PDF's rule that the app uses
the classes for the collections.

**This follows the MVC pattern** (Model, View, Controller): `models/` are the M,
`client/views/` are the V and `controllers/` are the C, with `routes/`
connecting URLs to controllers.

### How a request flows

```
browser → route (routes/) → requireLogin (if protected) → controller (controllers/)
        → class (classes/Login.js or ShoppingCart.js) → Mongoose model → MongoDB
        → controller renders an EJS page inside layout.ejs → browser
```

The controllers never query the cart or login collections directly. They go
through the two required classes, so all the database logic lives in one place.

### Database (3 collections)

| Collection | Fields                                                      | Notes                                            |
| ---------- | ----------------------------------------------------------- | ------------------------------------------------ |
| `login`    | `first`, `last`, `userid`, `password`                       | `userid` is unique; `password` is an argon2 hash |
| `catalog`  | `code`, `name`, `description`, `price`, `image`, `quantity` | loaded from `catalog.json` by `npm run seed`     |
| `cart`     | `userid`, `code`, `name`, `price`, `image`, `quantity`      | one row per user per product (unique pair)       |

### The two required classes

**`ShoppingCart`** (`server/classes/ShoppingCart.js`)

| Method                          | What it does                                                     |
| ------------------------------- | ---------------------------------------------------------------- |
| `addItem(userid, code, qty)`    | Adds an item, or raises its quantity if it's already in the cart |
| `findItem(userid, code)`        | Returns one cart row                                             |
| `delItem(userid, code)`         | Removes an item                                                  |
| `setItemQty(userid, code, qty)` | Sets a quantity; 0 or less removes the item                      |
| `getCart(userid)`               | Returns the user's cart, sorted by name                          |
| `getTotal()`                    | Adds up price × quantity for the loaded cart                     |
| `emptyCart(userid)`             | Deletes everything in the user's cart                            |
| `printCart()`                   | Logs the cart to the console                                     |

**`Login`** (`server/classes/Login.js`)

| Member                                   | What it does                                                 |
| ---------------------------------------- | ------------------------------------------------------------ |
| `constructor()`                          | Sets up the class                                            |
| `addUser(userid, password, first, last)` | Hashes the password and saves a new user; refuses duplicates |
| `getUser(userid)`                        | Returns one user                                             |
| `findUser(userid)`                       | Returns whether a user exists                                |
| `checkPassword(userid, password)`        | Extra: verifies a password against the stored hash           |

### Routes

| Method | URL                   | Login needed | Does                          |
| ------ | --------------------- | ------------ | ----------------------------- |
| GET    | `/login`, `/register` | no           | show the forms                |
| POST   | `/login`              | no           | check password, start session |
| POST   | `/register`           | no           | create the account            |
| GET    | `/logout`             | no           | end the session               |
| GET    | `/`, `/products`      | yes          | all products                  |
| GET    | `/solopage/:code`     | yes          | one product                   |
| GET    | `/about`, `/contact`  | yes          | info pages                    |
| GET    | `/cart`               | yes          | the cart                      |
| POST   | `/cart/add/:code`     | yes          | add one                       |
| POST   | `/cart/update/:code`  | yes          | set a quantity (0–99)         |
| POST   | `/cart/delete/:code`  | yes          | remove an item                |
| GET    | `/thankyou`           | yes          | check out and empty the cart  |

### Security basics

- Passwords are hashed with argon2, never stored as plain text.
- The session is regenerated on login (prevents session fixation) and destroyed on
  logout, and the cookie is cleared.
- Protected pages send `Cache-Control: no-store`, so the Back button can't show a
  logged-in page after logout.
- Quantities are validated (whole numbers 0–99) and unknown product codes give a 404.
- EJS escapes everything printed with `<%= %>`, and the contact form writes its
  message with `textContent`, so typed text can't inject HTML.

---

## 4. How I got it done

I built this in about **a day and a half (29–30 October 2026)**. Two things made that
possible: I acted as the **system architect** instead of trying to hand-write every
line, and I **reused a lot of my own earlier code** instead of starting from zero.

### My role: system architect

- **Planned the structure:** decided on the `client/` + `server/` split, the order
  of work (database → models → classes → backend → tests → pages), and kept a
  written plan (`classproject_instructions/CIS485-2-final-plan-and-build-record.md`) that
  every step followed.
- **Set up the infrastructure:** created a separate MongoDB Atlas account and
  cluster for this class so it stays apart from my portfolio project, and managed
  the `.env` secrets myself. Later switched the project to a local MongoDB
  so it runs on any computer without my Atlas login.
- **Wrote the two required classes myself** (`Login` and `ShoppingCart`), then fixed
  them from test results until they passed every check.
- **Built the backend files myself** (config, middleware, controllers, routes) from
  the plan, then debugged them from test reports until all 46 checks passed.
- **Made the design decisions:** which old projects to pull from, what the store
  should look like, which features to add (search, filter, countdown), and which
  AI tool handled which part.
- **Reviewed and tested** each piece in the browser before moving on.

### What I reused

| From                                              | What I took                                                                                                                                                            | Where it ended up                                                      |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| My old HTML/CSS/JS computer-parts store           | The 48 products and photos, overall look, background, nav buttons, about and contact pages, `collectData()` contact script                                             | `catalog.json`, `styles.css`, `about.ejs`, `contact.ejs`, `contact.js` |
| My Xenoblade locations project (CodePath Web103)  | The event card component (`Event.jsx`), the location filter (`Events.jsx`) and the countdown timer (`Countdown.jsx`), converted from React to EJS and plain JavaScript | `partials/productCard.ejs`, `products.js`, `countdown.js`              |
| My Dark Souls 2 weapons project (CodePath Web103) | The live search that hides cards that don't match and shows a count                                                                                                    | `products.js`                                                          |
| Red Leaves template (required by the class)       | Page structure, header/footer, image slider, headings                                                                                                                  | `layout.ejs`, `partials/`, `products.ejs`                              |
| My class notes / exercises                        | The `layout.ejs` + `express-ejs-layouts` pattern and the class layouts for `Login` and `ShoppingCart`                                                                  | `client/views/`, `server/classes/`                                     |

### Where I used AI (and for what)

I used AI tools the way a lead uses a team: I decided what to build and checked the
results, and the tools sped up the typing, testing and conversion work.

**Claude** (Anthropic):

- Helped me turn the assignment PDF into a step-by-step written plan, and rewrote
  it when I asked for it backend-first and clearer.
- Explained the concepts I needed (sessions, middleware, Mongoose, ES modules)
  using Java comparisons.
- Tested my classes and backend files against a stand-in database and told me
  exactly what to fix. I made the fixes myself.
- Wrote the tested reference code in the plan that I built my backend files from.
- Converted my old store pages, my Xenoblade card and the Red Leaves template into
  the shared layout, header, footer, product card, products, login, register, about
  and contact pages, and the main stylesheet.
- Added the search bar, category filter and countdown by combining my Dark Souls
  and Xenoblade code, fixed the footer so it sticks to the bottom, and made the
  cart badge go through `ShoppingCart`.
- Wrote this README from my notes on what I did.
- **Final check (29 November 2026):** retested the whole project against every
  requirement in the assignment PDF (58 automated checks, all passed), and caught
  that the cart's checkout link needed to say **Place Order** like the PDF asks.
- **Holiday sale:** at my request, added the January 1st sale with random items
  marked down and the old price struck through (`config/sale.js`, the product
  card, the product page and the countdown).

**ChatGPT** (OpenAI):

- Built the cart, product details (solopage), thank-you and 404 pages and their CSS
  from a prompt that followed my plan's page contract.
- Reviewed the project against the rubric and caught the two last fixes (cart
  badge through `ShoppingCart`, stale count on the thank-you page).

---

## 5. Testing

| What                           | How                                                                                                                                      | Result     |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| Database connection            | `npm run check-db` against Atlas, then again against local MongoDB                                                                       | passed     |
| Seed                           | ran twice; still exactly 48 products                                                                                                     | passed     |
| `ShoppingCart` class           | every method, including adding twice, quantity 0, and unknown codes                                                                      | 23 / 23    |
| `Login` class                  | add, duplicate, get, find, correct and wrong passwords                                                                                   | all passed |
| Backend (routes + controllers) | wrong/blank/mismatched passwords, duplicate users, bad quantities, two users kept separate, 404s logged in and out, logout + Back button | 46 / 46    |
| Pages                          | every page rendered in a real browser (Playwright) with screenshots                                                                      | all render |
| Search + filter                | search alone, filter alone, both together, no matches                                                                                    | passed     |
| Countdown                      | ticks every second, no browser errors                                                                                                    | passed     |
| Footer                         | sits at the bottom on all 8 short and long pages                                                                                         | passed     |
| Postman                        | the 16 requests in section 9.2 of the plan (login, register, every cart route, logged-out redirects, 404s)                               | 16 / 16    |
| Cart badge                     | 3 items → badge 3; checkout → 0 on the thank-you page and after                                                                          | passed     |
| Final requirements check       | every requirement in the assignment PDF, plus the holiday sale, against a throwaway test database (29 Nov 2026)                           | 58 / 58    |

The classes and backend were tested against FerretDB (a MongoDB-compatible database
that runs locally) so tests never touched the real project data.

---

## 6. What's left

- CSS polish on a few pages.
- Zip the project **with** `server/data/catalog.json` and **without**
  `node_modules` and `.env`.

---

## 7. Credits

- Page template: **Red Leaves**, designed by
  [Free Web Templates](http://www.metamorphozis.com/free_templates/free_templates.php),
  coded by [Free CSS Templates](http://www.myfreecsstemplates.com/). The footer credit
  stays on every page as the template's license requires.
- Product photos and store design: from my earlier computer-parts store project.
- Card, filter, search and countdown code: adapted from my own CodePath Web103
  projects (Xenoblade locations, Dark Souls 2 weapons).
- Icons: Font Awesome 4.7.
