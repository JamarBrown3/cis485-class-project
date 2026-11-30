// Start here: node server.js, npm start, npm run dev, or the VS Code debugger.
// Works from any folder.
//
// On a fresh copy (just unzipped or cloned) the packages in node_modules
// aren't there yet, so this file runs `npm install` first, then starts the
// store from start.js. Only Node's built-in modules are imported here,
// because the other packages may not be installed yet.
import { existsSync, readFileSync } from "node:fs";
import { execSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const serverDir = path.dirname(fileURLToPath(import.meta.url));
const { dependencies = {} } = JSON.parse(
  readFileSync(path.join(serverDir, "package.json"), "utf8"),
);
const missing = Object.keys(dependencies).filter(
  (name) => !existsSync(path.join(serverDir, "node_modules", name, "package.json")),
);

// true when every package in package.json is already in node_modules.
const packagesInstalled = missing.length === 0;

if (packagesInstalled) {
  // Already installed (every start after the first): skip npm install.
  console.log("✅ Packages already installed, skipping npm install.");
} else {
  // First start on a fresh copy: install the missing packages once.
  console.log(`📦 Installing packages first (npm install): ${missing.join(", ")}`);
  try {
    execSync("npm install", {
      cwd: serverDir,
      stdio: "inherit",
      // Make sure npm is found next to the node that is running this file,
      // even when an editor starts node without the usual PATH.
      env: { ...process.env, PATH: `${path.dirname(process.execPath)}${path.delimiter}${process.env.PATH}` },
    });
  } catch {
    console.error("❌ npm install failed. Run `npm install` in the server folder, then start again.");
    process.exit(1);
  }
}

await import("./start.js");
