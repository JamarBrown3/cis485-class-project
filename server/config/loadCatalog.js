import fs from "node:fs";
import Catalog from "../models/Catalog.js";

// Replaces the catalog collection with the products in data/catalog.json.
// Used by `npm run seed`, and by the server the first time it starts on an
// empty database. Only touches the catalog collection, never login or cart.
export async function loadCatalog() {
  const items = JSON.parse(
    fs.readFileSync(new URL("../data/catalog.json", import.meta.url), "utf8"),
  );
  await Catalog.deleteMany({});
  await Catalog.insertMany(items);
  await Catalog.syncIndexes();
  return Catalog.countDocuments();
}

// Loads the catalog only if it's empty (a brand-new database).
export async function loadCatalogIfEmpty() {
  if ((await Catalog.countDocuments()) > 0) return;
  const count = await loadCatalog();
  console.log(`📦 The catalog was empty, so ${count} products were loaded from data/catalog.json.`);
}
