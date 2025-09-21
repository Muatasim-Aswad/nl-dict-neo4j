import { Injectable } from '@nestjs/common';
import { Phrase } from '../common/models';
import { Neo4jService } from '../neo4j/neo4j.service';
import { PhraseResponseType, PhraseWithWordsType } from './dto/phrase.dto';
import { int } from 'neo4j-driver';

@Injectable()
export class PhraseRepository {
  constructor(private neo4jService: Neo4jService) {}

  async insertPhrase(phrase: Phrase): Promise<void> {
    const session = this.neo4jService.getSession();
    try {
      await session.executeWrite(async (tx) => {
        // Create phrase node
        await tx.run(
          `
          MERGE (p:Phrase {text: $text})
          `,
          { text: phrase.text },
        );

        // Break phrase into words and create relationships
        const words = this.extractWords(phrase.text);

        for (const word of words) {
          await tx.run(
            `
            MATCH (p:Phrase {text: $phraseText})
            MERGE (w:Word {text: $wordText})
            MERGE (p)-[:CONSIST_OF]->(w)
            `,
            { phraseText: phrase.text, wordText: word },
          );
        }
      });
    } finally {
      await session.close();
    }
  }

  async findPhrase(text: string): Promise<PhraseResponseType | null> {
    const session = this.neo4jService.getSession();
    try {
      const result = await session.executeRead(async (tx) =>
        tx.run(
          `
          MATCH (p:Phrase {text: $text})
          RETURN p.text as text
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

  async findPhraseWithWords(text: string): Promise<PhraseWithWordsType | null> {
    const session = this.neo4jService.getSession();
    try {
      const result = await session.executeRead(async (tx) =>
        tx.run(
          `
          MATCH (p:Phrase {text: $text})
          OPTIONAL MATCH (p)-[:CONSIST_OF]->(w:Word)
          RETURN p.text as text, collect(w.text) as words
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

  async findPhrases(
    limit: number = 50,
    offset: number = 0,
  ): Promise<PhraseResponseType[]> {
    const session = this.neo4jService.getSession();
    try {
      const result = await session.executeRead(async (tx) =>
        tx.run(
          `
          MATCH (p:Phrase)
          RETURN p.text as text
          ORDER BY p.text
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

  private extractWords(text: string): string[] {
    // Enhanced word extraction - preserve apostrophes in contractions
    return text
      .toLowerCase()
      .replace(/[^\w\s']/g, '') // Keep apostrophes for contractions like 's
      .split(/\s+/)
      .filter((word) => word.length > 0);
  }
}
