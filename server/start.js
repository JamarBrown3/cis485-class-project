// Starts the store. server.js runs this after making sure the packages are installed.
import "./config/env.js";
import app from "./app.js";
import { connectDatabase } from "./config/database.js";
import { loadCatalogIfEmpty } from "./config/loadCatalog.js";

const port = Number(process.env.PORT || 3000);

try {
  await connectDatabase();
  await loadCatalogIfEmpty();

  const server = app.listen(port, () => {
    console.log(`✅ Store running at http://localhost:${port}`);
  });

  server.on("error", (error) => {
    console.error("❌ Server failed to start:", error.code === "EADDRINUSE"
      ? `port ${port} is already in use (stop the other server or change PORT)`
      : error.message);
    process.exit(1);
  });
} catch (error) {
  console.error("❌ Startup failed:", error.message);
  console.error("   Is MongoDB running? Check MONGODB_URI in server/.env (mongodb://127.0.0.1:27017).");
  process.exit(1);
}
