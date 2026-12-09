import "dotenv/config";
import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
import app from "./app.js";
import { connectDatabase } from "./config/database.js";

const PORT = process.env.PORT || 3000;

try {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET tanımlı değil");
  }
  if (!process.env.CORS_ORIGIN) {
    throw new Error("CORS_ORIGIN tanımlı değil");
  }
  await connectDatabase();
  app.listen(PORT, () => {
    console.log(`API: http://localhost:${PORT}`);
  });
} catch (err) {
  console.error(`Bağlanılamadı: ${err.message}`);
  process.exit(1);
}