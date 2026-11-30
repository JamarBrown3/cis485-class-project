// Loads data/catalog.json into the catalog collection.
// Run from server/:  npm run seed
// Safe to run again: it clears the catalog first, so there are never duplicates.
// It only touches the catalog collection, never login or cart.
import "../config/env.js";
import fs from "node:fs";
import mongoose from "mongoose";
import { connectDatabase } from "../config/database.js";
import Catalog from "../models/Catalog.js";

try {
  const items = JSON.parse(
    fs.readFileSync(new URL("../data/catalog.json", import.meta.url), "utf8"),
  );

  await connectDatabase();
  await Catalog.deleteMany({});
  await Catalog.insertMany(items);
  await Catalog.syncIndexes();

  const count = await Catalog.countDocuments();
  console.log(`✅ Loaded ${count} catalog items into "catalog".`);
} catch (error) {
  console.error("❌ Seed failed:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
