import { db } from "./Neo4jConnection.js";
import queries from "./queries.js";

async function main() {
  try {
    // Connect to Neo4j database
    await db.connect();
    console.log("✓ Connected to Neo4j database");

    // Test the connection with a simple query
    const session = db.getSession();
    try {
      const result = await session.run('RETURN "Hello Neo4j!" as message');
      const message = result.records[0].get("message");
      console.log("✓ Database test:", message);
    } finally {
      await session.close();
    }

    console.log("🚀 Dutch Dictionary server is ready!");

    await queries();

    // Keep the process running
    process.on("SIGINT", async () => {
      console.log("\n🔌 Disconnecting from database...");
      await db.close();
      console.log("✓ Database connection closed");
      process.exit(0);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
}

main();
