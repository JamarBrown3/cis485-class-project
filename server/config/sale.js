import crypto from "node:crypto";

// Holiday sale: some products are marked down until January 1st at midnight.
//
// Which products are on sale is picked "randomly", but with a fixed seed:
// each product code is hashed together with SALE_NAME, and the hash decides
// whether that product is on sale and how much it's marked down.
// That way the same products stay on sale every time the server restarts,
// and the price on the products page always matches the price in the cart.
// Change SALE_NAME to pick a different random set of products.

export const SALE_NAME = "holiday-2026";

// January 1st, 2027 at 12:00 AM (month 0 = January).
export const SALE_ENDS = new Date(2027, 0, 1, 0, 0, 0);

const DISCOUNTS = [10, 15, 20, 25, 30]; // percent off
const ONE_IN = 4; // about 1 in 4 products goes on sale

export function saleIsOn(now = new Date()) {
  return now < SALE_ENDS;
}

// Percent off for this product code, or 0 if it isn't on sale.
export function percentOff(code, now = new Date()) {
  if (!saleIsOn(now)) return 0;
  const hash = crypto.createHash("sha256").update(`${SALE_NAME}:${code}`).digest();
  if (hash[0] % ONE_IN !== 0) return 0;
  return DISCOUNTS[hash[1] % DISCOUNTS.length];
}

// Adds sale info to a product: percentOff and salePrice (null when not on sale).
// The original `price` is left as it is, so the page can strike it through.
export function withSale(product, now = new Date()) {
  const off = percentOff(product.code, now);
  return {
    ...product,
    percentOff: off,
    salePrice: off ? Math.round(product.price * (100 - off)) / 100 : null,
  };
}

// The price the customer actually pays right now.
export function currentPrice(product, now = new Date()) {
  return withSale(product, now).salePrice ?? product.price;
}
