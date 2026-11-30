// Loads server/.env no matter which folder the app is started from
// (npm start in server/, npm start in the top folder, or the VS Code
// debugger running server.js). Without a .env file the defaults are used.
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";

dotenv.config({
  path: fileURLToPath(new URL("../.env", import.meta.url)),
  quiet: true,
});
