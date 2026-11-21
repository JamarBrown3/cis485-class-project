import mongoose from "mongoose";

// One document per registered user. Field names match the PDF exactly.
// `password` holds an Argon2 hash, never the real password.
const loginSchema = new mongoose.Schema(
  {
    first: String,
    last: String,
    userid: String,
    password: String,
  },
  { collection: "login" }, // the PDF's name; otherwise Mongoose would use "logins"
);

// The database itself refuses a second user with the same userid.
loginSchema.index({ userid: 1 }, { unique: true });

export default mongoose.model("Login", loginSchema);
