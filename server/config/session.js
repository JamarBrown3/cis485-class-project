import crypto from "node:crypto";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import session from "express-session";
import MongoStore from "connect-mongo";
import { MONGODB_URI, MONGODB_DB_NAME } from "./database.js";

// Login sessions. Each logged-in browser gets a cookie with a session id;
// the session itself (which userid is logged in) is saved in MongoDB in a
// "sessions" collection, so logins survive a server restart.

// The secret signs the cookie so it can't be faked. It comes from .env.
// If .env has none (for example, someone just downloaded the project), one is
// made the first time the server starts and saved in server/.session-secret.
// Every later start reads that same file, so logins survive a restart.
// The file is in .gitignore, so it is never committed.
function getSessionSecret() {
  if (process.env.SESSION_SECRET) return process.env.SESSION_SECRET;

  const secretFile = fileURLToPath(new URL("../.session-secret", import.meta.url));
  if (fs.existsSync(secretFile)) {
    return fs.readFileSync(secretFile, "utf8").trim();
  }

  const secret = crypto.randomBytes(32).toString("hex");
  fs.writeFileSync(secretFile, secret + "\n", { mode: 0o600 }); // only you can read it
  console.log("🔑 No SESSION_SECRET in server/.env, so one was made and saved in server/.session-secret.");
  return secret;
}

const secret = getSessionSecret();

export default session({
  secret,
  resave: false, // don't re-save a session that didn't change
  saveUninitialized: false, // don't create a session until someone logs in
  store: MongoStore.create({ mongoUrl: MONGODB_URI, dbName: MONGODB_DB_NAME }),
  cookie: {
    httpOnly: true, // browser JavaScript can't read the cookie
    sameSite: "lax", // cookie isn't sent on most requests from other sites
    maxAge: 1000 * 60 * 60 * 2, // logged out after 2 hours
  },
});
