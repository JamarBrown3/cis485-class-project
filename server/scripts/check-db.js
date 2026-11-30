// One-time connection test: npm run check-db (from server/).
// Writes one document, reads it back, then deletes it and its
// temporary collection, so nothing is left behind.
import "../config/env.js";
import mongoose from "mongoose";
import { connectDatabase } from "../config/database.js";

try {
  await connectDatabase();
  const db = mongoose.connection.db;
  const test = db.collection("connection_check");

  const { insertedId } = await test.insertOne({ note: "hello from cis485", at: new Date() });
  const found = await test.findOne({ _id: insertedId });
  console.log(found ? "✅ Write and read worked." : "❌ Wrote a document but couldn't read it back.");

  await test.drop();
  const names = (await db.listCollections().toArray()).map((c) => c.name);
  console.log(`✅ Cleaned up. Collections now: ${names.length ? names.join(", ") : "(none yet)"}`);
} catch (error) {
  console.error("❌ Database check failed:", error.message);
  console.error("   Is MongoDB running? Check MONGODB_URI in server/.env (mongodb://127.0.0.1:27017).");
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
