// Loads data/catalog.json into the catalog collection.
// Run:  npm run seed   (the server also does this by itself when the catalog is empty)
// Safe to run again: it clears the catalog first, so there are never duplicates.
// It only touches the catalog collection, never login or cart.
import "../config/env.js";
import mongoose from "mongoose";
import { connectDatabase } from "../config/database.js";
import { loadCatalog } from "../config/loadCatalog.js";

try {
  await connectDatabase();
  const count = await loadCatalog();
  console.log(`✅ Loaded ${count} catalog items into "catalog".`);
} catch (error) {
  console.error("❌ Seed failed:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
