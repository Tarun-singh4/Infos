import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { connectDB } from "./config/db.js";
import { ensureAdminAccountExists } from "./services/auth.service.js";

async function main() {
  await connectDB();
  await ensureAdminAccountExists().catch((err) => {
    console.error("[auth] failed to ensure admin account exists:", err);
  });

  const app = createApp();
  app.listen(env.port, () => {
    console.log(`[portfolio-backend] listening on http://localhost:${env.port} (${env.nodeEnv})`);
  });
}

main();