import { Injectable } from '@nestjs/common';
import { Sentence } from '../common/models';
import { Neo4jService } from '../neo4j/neo4j.service';
import {
  SentenceResponseType,
  SentenceWithWordsType,
} from './dto/sentence.dto';
import { int } from 'neo4j-driver';

@Injectable()
export class SentenceRepository {
  constructor(private neo4jService: Neo4jService) {}

  async insertSentence(sentence: Sentence): Promise<void> {
    const session = this.neo4jService.getSession();
    try {
      await session.executeWrite(async (tx) => {
        // Create sentence node
        await tx.run(
          `
          MERGE (s:Sentence {text: $text})
          `,
          { text: sentence.text },
        );

        // Break sentence into words and create relationships
        const words = this.extractWords(sentence.text);

        for (const word of words) {
          await tx.run(
            `
            MATCH (s:Sentence {text: $sentenceText})
            MERGE (w:Word {text: $wordText})
            MERGE (s)-[:EXAMPLE_OF]->(w)
            `,
            { sentenceText: sentence.text, wordText: word },
          );
        }
      });
    } finally {
      await session.close();
    }
  }

  async findSentence(text: string): Promise<SentenceResponseType | null> {
    const session = this.neo4jService.getSession();
    try {
      const result = await session.executeRead(async (tx) =>
        tx.run(
          `
          MATCH (s:Sentence {text: $text})
          RETURN s.text as text
          `,
          { text },
        ),
      );

      if (result.records.length === 0) return null;

      const record = result.records[0];
      return {
        text: record.get('text'),
      };
    } finally {
      await session.close();
    }
  }

  async findSentenceWithWords(
    text: string,
  ): Promise<SentenceWithWordsType | null> {
    const session = this.neo4jService.getSession();
    try {
      const result = await session.executeRead(async (tx) =>
        tx.run(
          `
          MATCH (s:Sentence {text: $text})
          OPTIONAL MATCH (s)-[:EXAMPLE_OF]->(w:Word)
          RETURN s.text as text, collect(w.text) as words
          `,
          { text },
        ),
      );

      if (result.records.length === 0) return null;

      const record = result.records[0];
      return {
        text: record.get('text'),
        words: record.get('words'),
      };
    } finally {
      await session.close();
    }
  }

  async findSentences(
    limit: number = 50,
    offset: number = 0,
  ): Promise<SentenceResponseType[]> {
    const session = this.neo4jService.getSession();
    try {
      const result = await session.executeRead(async (tx) =>
        tx.run(
          `
          MATCH (s:Sentence)
          RETURN s.text as text
          ORDER BY s.text
          SKIP $offset
          LIMIT $limit
          `,
          { limit: int(limit), offset: int(offset) },
        ),
      );

      return result.records.map((record) => ({
        text: record.get('text'),
      }));
    } finally {
      await session.close();
    }
  }

  async findSentencesByWord(
    word: string,
    limit: number = 50,
    offset: number = 0,
  ): Promise<SentenceResponseType[]> {
    const session = this.neo4jService.getSession();
    try {
      const result = await session.executeRead(async (tx) =>
        tx.run(
          `
          MATCH (w:Word {text: $word})<-[:EXAMPLE_OF]-(s:Sentence)
          RETURN s.text as text
          ORDER BY s.text
          SKIP $offset
          LIMIT $limit
          `,
          { word: word.toLowerCase(), limit: int(limit), offset: int(offset) },
        ),
      );

      return result.records.map((record) => ({
        text: record.get('text'),
      }));
    } finally {
      await session.close();
    }
  }

  private extractWords(text: string): string[] {
    // Enhanced word extraction - preserve apostrophes in contractions
    return text
      .toLowerCase()
      .replace(/[^\w\s']/g, '') // Keep apostrophes for contractions like 's
      .split(/\s+/)
      .filter((word) => word.length > 0);
  }
}
