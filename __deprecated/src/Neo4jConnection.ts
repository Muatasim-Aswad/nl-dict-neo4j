import neo4j, { Driver, Session } from "neo4j-driver";

class Neo4jConnection {
  private driver: Driver | null = null;

  async connect(): Promise<void> {
    const uri = process.env.NEO4J_URI;
    const username = process.env.NEO4J_USERNAME;
    const password = process.env.NEO4J_PASSWORD;

    if (!password || !username || !uri) {
      throw new Error(
        "NEO4J_PASSWORD, NEO4J_USERNAME, and NEO4J_URI environment variables are required",
      );
    }

    this.driver = neo4j.driver(uri, neo4j.auth.basic(username, password));

    // Test connection
    const serverInfo = await this.driver.getServerInfo();
    console.log(serverInfo);
  }

  getSession(): Session {
    if (!this.driver) {
      throw new Error("Database not connected. Call connect() first.");
    }
    return this.driver.session();
  }

  async close(): Promise<void> {
    if (this.driver) {
      await this.driver.close();
      this.driver = null;
    }
  }
}

export const db = new Neo4jConnection();
