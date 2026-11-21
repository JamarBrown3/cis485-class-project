import mongoose from "mongoose";

// Where the database is. .env can change these; without .env the project
// uses the MongoDB running on this computer, so it works right after cloning.
export const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
export const MONGODB_DB_NAME = process.env.MONGODB_DB_NAME || "class_project";

// Connects to MongoDB and confirms it answers.
// The database name is passed separately, so the URI doesn't need a /dbname on the end.
export async function connectDatabase() {
  await mongoose.connect(MONGODB_URI, {
    dbName: MONGODB_DB_NAME,
    serverSelectionTimeoutMS: 10000,
  });

  await mongoose.connection.db.admin().ping();

  console.log(`✅ MongoDB connected to database "${mongoose.connection.name}".`);
}
