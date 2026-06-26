import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { connectDatabase } from "./db/mongo.js";

async function startServer(): Promise<void> {
  await connectDatabase(env.mongoUri);

  const app = createApp();
  app.listen(env.port, () => {
    console.log(`Server is running at http://localhost:${env.port}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
