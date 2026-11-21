# CIS485 Project — Requirements Test Report

Project: JB Computer Parts (Node.js + Express + EJS + MongoDB/Mongoose)
Requirements source: `CIS485-ProjectV2.pdf`
Tested: 2026-11-21, against a throwaway MongoDB database seeded from `server/data/catalog.json` with `npm run seed`.

**Result: 44 of 44 automated end-to-end checks passed.** Every requirement in the PDF is met.

## Requirement checklist

| PDF section | Requirement | Status | How it was verified |
|---|---|---|---|
| Header | Use a template from TEMPLATES.ZIP | Met | Red Leaves template (header, footer, nivo slider, `hh1` login box) |
| Header | Own images, prices, names, descriptions | Met | 48 computer-part items with their own images; none of the sample TVs used |
| 01 | Member names | Met | Jamar Brown, on the About page and in the footer |
| 02 | login.ejs: redirects to products on success, links to register | Met | POST /login → 302 /products; page links to /register |
| 02 | register.ejs: userid + password, no duplicates, links to login, saved in `login` | Met | Duplicate userid → 409; stored once in `login` collection |
| 02 | products.ejs: catalog items, links to solopage and cart | Met | All 48 catalog items render; links to /solopage/:code and /cart |
| 02 | solopage.ejs: dynamic from catalog (5+ items) | Met | /solopage/1–5 each show that item's catalog name; unknown code → 404 |
| 02 | about.ejs: full member names | Met | "Jamar Brown" listed as the group member; the "Our team" section also has two fictional staff profiles (Mike Ross, Jane Doe) as website content |
| 02 | contact.ejs: email form (not functional) | Met | Form present; JS only shows a confirmation |
| 02 | cart.ejs: modify/delete quantities, checkout link | Met | Update, Remove, Place Order → /thankyou |
| 02 | thankyou.ejs: "Thank you for your order" + Continue Shopping → products | Met | Both present |
| 03 | loginSchema / catalogSchema / cartSchema fields | Met | Stored documents have exactly the PDF's fields |
| 04 | Add to cart; clicking again adds 1 | Met | Two adds → quantity 2 |
| 04 | Cart shows image, name, price, subtotal, grand total | Met | 2 × $300 = $600 subtotal; grand total $1300.00 correct |
| 04 | Change quantity / delete items | Met | Qty set to 5; item deleted; qty 0 removes item |
| 04 | Thank-you page empties the user's cart | Met | Cart count 0 after /thankyou |
| 05 | Login redirects to products, with session validation | Met | express-session stored in MongoDB; `requireLogin` middleware |
| 05 | Logout link → login page | Met | /logout → 302 /login; protected pages blocked afterwards |
| 05 | Only login and register visible when logged out | Met | /, /products, /solopage, /about, /contact, /cart, /thankyou and POST /cart/add all redirect to /login |
| 06 | ShoppingCart class with addItem, findItem, delItem, setItemQty, getCart, getTotal, emptyCart, printCart; used for all cart changes | Met | `server/classes/ShoppingCart.js`; cart controller and header count go through it |
| 07 | Login class with constructor, addUser, getUser, findUser; used for the login collection | Met | `server/classes/Login.js` (adds `checkPassword`; passwords hashed with Argon2) |
| 08 | catalog.json with 4+ items, descriptions of 5+ words | Met | 48 items; no description under 5 words |
| Delivery | Runnable app zip including catalog.json | Ready | `server/data/catalog.json` is included |

## Fix made after testing

1. Renamed catalog item 42 from "Prism Midterm" to "Prism Midtower" to match its image. Run `npm run seed` again to load the new name into MongoDB.

## Before pushing to GitHub

`.gitignore` already excludes `.env`, `.env.atlas` and `node_modules/`. The project folder is not a git repository yet.

## How to run

```bash
cd server
npm install
npm run seed
npm start
```

Then open http://localhost:3000 (MongoDB must be running locally).
