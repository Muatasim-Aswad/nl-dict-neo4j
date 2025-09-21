import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import neo4j, { Driver, Session } from 'neo4j-driver';
import da from 'zod/v4/locales/da.js';

@Injectable()
export class Neo4jService implements OnModuleInit, OnModuleDestroy {
  private driver: Driver | null = null;

  async onModuleInit(): Promise<void> {
    await this.connect();
  }

  async onModuleDestroy(): Promise<void> {
    await this.close();
  }

  async connect(): Promise<void> {
    const uri = process.env.NEO4J_URI;
    const username = process.env.NEO4J_USERNAME;
    const password = process.env.NEO4J_PASSWORD;

    if (!password || !username || !uri) {
      throw new Error(
        'NEO4J_PASSWORD, NEO4J_USERNAME, and NEO4J_URI environment variables are required',
      );
    }

    this.driver = neo4j.driver(uri, neo4j.auth.basic(username, password));

    // Test connection
    const serverInfo = await this.driver.getServerInfo();
    console.log('✓ Connected to Neo4j database:', serverInfo.address);
  }

  getSession(): Session {
    if (!this.driver) {
      throw new Error('Database not connected. Call connect() first.');
    }

    const options = {
      database: process.env.DB_NAME || 'neo4j',
    };
    return this.driver.session(options);
  }

  async close(): Promise<void> {
    if (this.driver) {
      await this.driver.close();
      this.driver = null;
      console.log('✓ Neo4j connection closed');
    }
  }

  async testConnection(): Promise<string> {
    const session = this.getSession();
    try {
      const result = await session.run('RETURN "Hello Neo4j!" as message');
      return result.records[0].get('message') as string;
    } finally {
      await session.close();
    }
  }
}
